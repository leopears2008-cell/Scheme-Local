import time
import jwt
from conftest import hdr, mint, SECRET

BASE = "/api/applications"


def test_anonymous_blocked_from_user_data(client):
    assert client.get(BASE).status_code == 401
    assert client.get("/api/me").status_code == 401
    assert client.post("/api/ask", json={"message": "x", "session_id": "s"}).status_code == 401


def test_garbage_token_rejected(client):
    assert client.get(BASE, headers=hdr("not.a.jwt")).status_code == 401


def test_expired_token_rejected(client):
    token = mint("11111111-1111-1111-1111-111111111111", iat=int(time.time()) - 7200, exp_in=60)
    assert client.get(BASE, headers=hdr(token)).status_code == 401


def test_wrong_audience_rejected(client):
    assert client.get(BASE, headers=hdr(mint("11111111-1111-1111-1111-111111111111", aud="other"))).status_code == 401


def test_anon_role_token_rejected(client):
    assert client.get(BASE, headers=hdr(mint("11111111-1111-1111-1111-111111111111", role="anon"))).status_code == 401


def test_forged_signature_rejected(client):
    forged = jwt.encode(
        {"sub": "x", "aud": "authenticated", "role": "authenticated", "exp": int(time.time()) + 99,
         "email": "citizen@example.com", "email_confirmed_at": int(time.time())},
        "wrong-secret-xxxxxxxxxxxxxxxxxxxxxxxxxx", algorithm="HS256"
    )
    assert client.get(BASE, headers=hdr(forged)).status_code == 401



def test_legacy_locally_minted_tokens_without_session_id_are_rejected(client):
    legacy = jwt.encode(
        {"sub": "citizen:1234567890", "email": "legacy@example.com",
         "email_confirmed_at": int(time.time()), "aud": "authenticated",
         "role": "authenticated", "iss": "https://test.supabase.co/auth/v1",
         "iat": int(time.time()), "exp": int(time.time()) + 600},
        SECRET, algorithm="HS256"
    )
    assert client.get(BASE, headers=hdr(legacy)).status_code == 401


def test_token_without_email_identity_rejected(client):
    token = mint("11111111-1111-1111-1111-111111111111", email="")
    assert client.get(BASE, headers=hdr(token)).status_code == 401


def test_unverified_session_blocked_from_protected_api(client, monkeypatch):
    token = jwt.encode(
        {"sub": "11111111-1111-1111-1111-111111111111", "email": "citizen@example.gov.in",
         "session_id": "99999999-9999-9999-9999-999999999999", "aud": "authenticated", "role": "authenticated", "iss": "https://test.supabase.co/auth/v1",
         "iat": int(time.time()), "exp": int(time.time()) + 600},
        SECRET, algorithm="HS256"
    )
    from types import SimpleNamespace
    import security.auth as auth_module
    import config
    monkeypatch.setattr(config, "SUPABASE_ANON_KEY", "test-public-anon-key")
    monkeypatch.setattr(auth_module.httpx, "get", lambda *args, **kwargs: SimpleNamespace(status_code=200, json=lambda: {"email": "citizen@example.gov.in", "email_confirmed_at": None}))
    assert client.get(BASE, headers=hdr(token)).status_code == 403


def test_citizen_cannot_reach_admin(client, citizen):
    assert client.get("/api/admin/schemes", headers=hdr(citizen)).status_code == 403
    assert client.get("/api/admin/roles", headers=hdr(citizen)).status_code == 403


def test_admin_cannot_manage_roles(client, admin):
    assert client.get("/api/admin/roles", headers=hdr(admin)).status_code == 403
    assert client.post("/api/admin/roles", headers=hdr(admin), json={"user_id": "x" * 36, "role": "admin"}).status_code == 403


def test_frontend_role_claims_are_ignored(client):
    fake = jwt.encode(
        {"sub": "55555555-5555-5555-5555-555555555555", "email": "fake@example.com",
         "session_id": "99999999-9999-9999-9999-999999999999", "email_confirmed_at": int(time.time()), "aud": "authenticated", "role": "authenticated",
         "user_metadata": {"role": "admin"}, "app_metadata": {"role": "super_admin"},
         "iss": "https://test.supabase.co/auth/v1", "iat": int(time.time()), "exp": int(time.time()) + 600},
        SECRET, algorithm="HS256"
    )
    assert client.get("/api/admin/schemes", headers=hdr(fake)).status_code == 403


def test_super_admin_email_bootstrap_from_env(client, monkeypatch):
    import config
    from repo import repo
    monkeypatch.setattr(config, "SUPER_ADMIN_EMAILS", ["root@example.gov.in"])
    uid = "66666666-6666-6666-6666-666666666666"
    token = mint(uid, email="root@example.gov.in")
    assert client.get("/api/admin/roles", headers=hdr(token)).status_code == 200
    assert repo().get_role(uid) == "super_admin"


def test_user_isolation_on_applications(client, citizen, other):
    response = client.post(BASE, headers=hdr(citizen), json={"scheme_id": "pm_kisan"})
    assert response.status_code == 201
    app_id = response.json()["id"]
    assert client.get(BASE, headers=hdr(other)).json() == []
    assert client.get(f"{BASE}/{app_id}", headers=hdr(other)).status_code == 404
    assert client.patch(f"{BASE}/{app_id}", headers=hdr(other), json={"status": "approved"}).status_code == 404
    assert client.delete(f"{BASE}/{app_id}", headers=hdr(other)).status_code == 404


def test_legacy_otp_and_fake_password_endpoints_are_removed(client):
    assert client.post("/api/auth/send-otp", json={"phone_number": "+919876543210"}).status_code == 404
    assert client.post("/api/auth/verify-otp", json={"phone_number": "+919876543210", "otp": "123456"}).status_code == 404
    assert client.post("/api/auth/email-login", json={"email": "x@example.com", "password": "password"}).status_code == 404
    assert client.post("/api/auth/email-signup", json={"email": "x@example.com", "password": "password"}).status_code == 404
