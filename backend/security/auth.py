"""Supabase JWT validation and server-side role resolution.

The browser authenticates directly with Supabase Auth. This API accepts only signed
Supabase access tokens, then confirms the email-verification state with Supabase Auth.
No locally minted or demo JWT can authenticate a citizen.
"""
import time
from dataclasses import dataclass, field

import httpx
import jwt
from fastapi import Depends, Header, HTTPException

import config
from repo import repo

_jwks = {}


@dataclass
class Principal:
    user_id: str
    phone: str
    token: str
    iat: int
    email: str = ""
    full_name: str = ""
    email_verified: bool = False
    _role: str | None = field(default=None, repr=False)

    @property
    def is_guest(self) -> bool:
        return self.user_id.startswith("guest:")

    @property
    def role(self) -> str:
        if self.is_guest:
            return "guest"
        if self._role is None:
            r = repo().get_role(self.user_id)
            if self.email and self.email in config.SUPER_ADMIN_EMAILS and r != "super_admin":
                repo().set_role(self.user_id, "super_admin", granted_by=None)
                r = "super_admin"
            self._role = r or "citizen"
        return self._role

    @property
    def masked_phone(self) -> str:
        # Retained for response compatibility; phone numbers are no longer auth identifiers.
        return ""

    @property
    def masked_email(self) -> str:
        if "@" not in self.email:
            return ""
        local, domain = self.email.split("@", 1)
        return f"{local[:1]}***@{domain}"


def decode_token(token: str) -> dict:
    try:
        common = dict(audience="authenticated", options={"require": ["exp", "sub", "aud", "session_id"]}, leeway=10)
        if config.SUPABASE_URL:
            common["issuer"] = f"{config.SUPABASE_URL}/auth/v1"
        if config.SUPABASE_JWT_SECRET:
            claims = jwt.decode(token, config.SUPABASE_JWT_SECRET, algorithms=["HS256"], **common)
        elif config.SUPABASE_URL:
            if "c" not in _jwks:
                _jwks["c"] = jwt.PyJWKClient(
                    f"{config.SUPABASE_URL}/auth/v1/.well-known/jwks.json", cache_keys=True
                )
            key = _jwks["c"].get_signing_key_from_jwt(token).key
            claims = jwt.decode(token, key, algorithms=["ES256", "RS256"], **common)
        else:
            raise HTTPException(503, "Supabase authentication is not configured on the server")
    except HTTPException:
        raise
    except jwt.PyJWTError:
        raise HTTPException(401, "Invalid or expired session", headers={"WWW-Authenticate": "Bearer"})
    if claims.get("role") != "authenticated":
        raise HTTPException(401, "Invalid session")
    if claims.get("is_anonymous") is True:
        raise HTTPException(401, "A registered account is required")
    return claims


def _email_is_confirmed(token: str, email: str, claims: dict) -> bool:
    """Use a signed confirmation claim when present; otherwise ask Supabase Auth directly."""
    if claims.get("email_confirmed_at"):
        return True
    if not config.SUPABASE_URL or not config.SUPABASE_ANON_KEY:
        raise HTTPException(503, "Supabase Auth is not configured on the server")
    try:
        response = httpx.get(
            f"{config.SUPABASE_URL}/auth/v1/user",
            headers={"apikey": config.SUPABASE_ANON_KEY, "Authorization": f"Bearer {token}"},
            timeout=5.0,
        )
    except httpx.HTTPError:
        raise HTTPException(503, "Unable to verify the Supabase session. Please retry.")
    if response.status_code != 200:
        raise HTTPException(401, "Session is invalid or expired", headers={"WWW-Authenticate": "Bearer"})
    user = response.json()
    return bool(user.get("email_confirmed_at") and (user.get("email") or "").lower() == email)


def optional_user(authorization: str | None = Header(None)) -> Principal | None:
    if not authorization:
        return None
    scheme, _, token = authorization.partition(" ")
    if scheme.lower() != "bearer" or not token:
        raise HTTPException(401, "Malformed Authorization header")
    from security import guest as guest_mod
    if guest_mod.is_guest_token(token):
        c = guest_mod.verify_token(token)
        return Principal(user_id=c["sub"], phone="", token=token, iat=int(c.get("iat", 0)))
    claims = decode_token(token)
    email = (claims.get("email") or "").strip().lower()
    if not email:
        raise HTTPException(401, "Email identity is missing from the Supabase session")
    verified = _email_is_confirmed(token, email, claims)
    return Principal(
        user_id=claims["sub"],
        phone="",
        token=token,
        iat=int(claims.get("iat", 0)),
        email=email,
        full_name=str((claims.get("user_metadata") or {}).get("full_name") or (claims.get("user_metadata") or {}).get("name") or "")[:100],
        email_verified=verified,
    )


def require_user(p: Principal | None = Depends(optional_user)) -> Principal:
    """Registered, email-verified citizens and admins only."""
    if p is None:
        raise HTTPException(401, "Login required", headers={"WWW-Authenticate": "Bearer"})
    if p.is_guest:
        raise HTTPException(403, "Guest sessions cannot save records or use this feature. Sign in with a verified email.")
    if not p.email_verified:
        raise HTTPException(403, "Verify your email address before using this feature.")
    return p


def require_verified_applicant(p: Principal = Depends(require_user)) -> Principal:
    """Applications and official form generation require a verified Supabase email."""
    if not p.email_verified:
        raise HTTPException(403, "Email verification is required before applying for government schemes.")
    return p


def require_user_or_guest(p: Principal | None = Depends(optional_user)) -> Principal:
    if p is None:
        raise HTTPException(401, "Login required", headers={"WWW-Authenticate": "Bearer"})
    if p.is_guest:
        return p
    if not p.email_verified:
        raise HTTPException(403, "Verify your email address before using this feature.")
    return p


def require_admin(p: Principal = Depends(require_user)) -> Principal:
    if p.role not in ("admin", "super_admin"):
        raise HTTPException(403, "Admin access required")
    return p


def require_super_admin(p: Principal = Depends(require_user)) -> Principal:
    if p.role != "super_admin":
        raise HTTPException(403, "Super admin access required")
    return p


def require_fresh(p: Principal = Depends(require_admin)) -> Principal:
    if time.time() - p.iat > config.FRESH_LOGIN_MINUTES * 60:
        raise HTTPException(
            401,
            f"Please sign in again (session older than {config.FRESH_LOGIN_MINUTES} min)",
            headers={"X-Reauth-Required": "true"},
        )
    return p
