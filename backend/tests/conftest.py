import os

import pytest

from app import create_app
from app.db.setup_database import setup_database

# Tests use their own database, so your local data is safe
os.environ["DB_NAME"] = "techtrek_test"


@pytest.fixture
def client():
    setup_database(with_demo_data=False)
    return create_app().test_client()


@pytest.fixture
def sign_up(client):
    """Creates a user and returns the headers that log them in."""

    def create_user(email="user@example.com"):
        response = client.post(
            "/api/auth/register",
            json={"name": "Test User", "email": email, "password": "Password123!"},
        )
        return {"Authorization": f"Bearer {response.json['data']['token']}"}

    return create_user
