"""Tests for the verified-email applicant gate."""
import time
import pytest
from fastapi import HTTPException

from security.auth import Principal, require_verified_applicant
from routers.tracker import create, NewApp
from routers.forms import summary, FillRequest, FieldValue
import schemes_store as store
from repo import MemoryRepo, set_repo


@pytest.fixture(autouse=True)
def setup_repo():
    set_repo(MemoryRepo())
    store.load_all()
    yield
    set_repo(None)


def principal(email_verified: bool, user_id: str = "citizen:test"):
    return Principal(
        user_id=user_id, phone="", token="test-token", iat=int(time.time()),
        email="citizen@example.com", email_verified=email_verified,
    )


def test_unverified_email_cannot_apply_or_generate_forms():
    p = principal(False)
    with pytest.raises(HTTPException) as gate:
        require_verified_applicant(p)
    assert gate.value.status_code == 403
    assert gate.value.detail == "Email verification is required before applying for government schemes."

    with pytest.raises(HTTPException) as app_error:
        create(NewApp(scheme_id="pm_kisan", status="submitted"), p=p)
    assert app_error.value.status_code == 403

    with pytest.raises(HTTPException) as pdf_error:
        summary(FillRequest(scheme_id="pm_kisan", fields=[FieldValue(label="Name", value="A")]), p=p)
    assert pdf_error.value.status_code == 403


def test_verified_email_can_apply_and_generate_summary():
    p = principal(True)
    assert require_verified_applicant(p) == p
    application = create(NewApp(scheme_id="pm_kisan", status="submitted"), p=p)
    assert application["status"] == "submitted"
    assert application["scheme_id"] == "pm_kisan"

    pdf = summary(FillRequest(scheme_id="pm_kisan", fields=[FieldValue(label="Full Name", value="Ramesh Kumar")]), p=p)
    assert pdf.media_type == "application/pdf"
    assert len(pdf.body) > 1000


def test_guest_cannot_apply():
    guest = principal(False, "guest:123")
    with pytest.raises(HTTPException) as error:
        require_verified_applicant(guest)
    assert error.value.status_code == 403
