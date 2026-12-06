"""Authentication status endpoint.

Signup, login, email confirmation, OAuth and password recovery are handled directly
by Supabase Auth from the browser. This API never handles or stores passwords.
"""
from fastapi import APIRouter, Header, HTTPException

from security.auth import optional_user

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.get("/status")
def auth_status(authorization: str | None = Header(None)):
    principal = optional_user(authorization)
    if principal is None:
        return {"authenticated": False, "email": None, "email_verified": False}
    if principal.is_guest:
        return {"authenticated": False, "guest": True, "email": None, "email_verified": False}
    return {
        "authenticated": True,
        "user_id": principal.user_id,
        "email": principal.email,
        "email_verified": principal.email_verified,
        "can_apply": principal.email_verified,
    }
