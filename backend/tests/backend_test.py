import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'http://localhost:8000').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Root
def test_root(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert "RMH" in r.json().get("message", "")


# Appointments CRUD
class TestAppointments:
    def test_create_appointment_success(self, client):
        payload = {
            "name": "TEST_Patient",
            "phone": "9999999999",
            "email": "test@example.com",
            "department": "Cardiology",
            "doctor": "Dr. Ramesh Varma",
            "preferred_date": "2026-02-15",
            "preferred_time": "10:00",
            "message": "Test appt"
        }
        r = client.post(f"{API}/appointments", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["ref_id"].startswith("RMH-")
        assert data["name"] == "TEST_Patient"
        assert data["department"] == "Cardiology"
        assert data["status"] == "pending"
        pytest.appt_ref = data["ref_id"]

    def test_create_appointment_minimum_required(self, client):
        payload = {
            "name": "TEST_MinimumUser",
            "phone": "8888888888",
            "department": "General",
            "preferred_date": "2026-02-20",
        }
        r = client.post(f"{API}/appointments", json=payload)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["ref_id"].startswith("RMH-")

    def test_create_appointment_missing_required(self, client):
        r = client.post(f"{API}/appointments", json={"name": "X"})
        assert r.status_code == 422

    def test_list_appointments_contains_created(self, client):
        r = client.get(f"{API}/appointments")
        assert r.status_code == 200
        docs = r.json()
        assert isinstance(docs, list)
        refs = [d.get("ref_id") for d in docs]
        assert getattr(pytest, "appt_ref", None) in refs
        # ensure no _id leaking as ObjectId
        for d in docs[:5]:
            assert "_id" not in d or isinstance(d.get("_id"), (str, type(None)))


# Contact
class TestContact:
    def test_contact_success(self, client):
        payload = {
            "name": "TEST_Contact",
            "email": "contact@example.com",
            "message": "Hello from test"
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["name"] == "TEST_Contact"
        assert d["email"] == "contact@example.com"

    def test_contact_missing_required(self, client):
        r = client.post(f"{API}/contact", json={"name": "x"})
        assert r.status_code == 422

    def test_contact_invalid_email(self, client):
        r = client.post(f"{API}/contact", json={
            "name": "TEST", "email": "not-an-email", "message": "hi"
        })
        assert r.status_code == 422
