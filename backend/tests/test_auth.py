import pytest

NEW_USER = {"name": "Alex Tan", "email": "alex@example.com", "password": "Password123!"}


def test_register_returns_user_and_token(client):
    response = client.post("/api/auth/register", json=NEW_USER)

    assert response.status_code == 201
    assert response.json["data"]["token"]
    assert response.json["data"]["user"] == {
        "id": 1,
        "name": "Alex Tan",
        "email": "alex@example.com",
    }


def test_register_rejects_duplicate_email(client):
    client.post("/api/auth/register", json=NEW_USER)
    response = client.post("/api/auth/register", json=NEW_USER)

    assert response.status_code == 409
    assert response.json["error"]["code"] == "EMAIL_TAKEN"


@pytest.mark.parametrize(
    ("field", "value"),
    [("name", "  "), ("email", "not-an-email"), ("password", "short"), ("password", "é" * 40)],
)
def test_register_names_the_invalid_field(client, field, value):
    response = client.post("/api/auth/register", json={**NEW_USER, field: value})

    assert response.status_code == 422
    assert response.json["error"]["code"] == "VALIDATION_ERROR"
    assert [detail["field"] for detail in response.json["error"]["details"]] == [field]


def test_login_token_opens_protected_route(client):
    client.post("/api/auth/register", json=NEW_USER)
    login = client.post(
        "/api/auth/login", json={"email": NEW_USER["email"], "password": NEW_USER["password"]}
    )
    headers = {"Authorization": f"Bearer {login.json['data']['token']}"}
    response = client.get("/api/auth/me", headers=headers)

    assert login.status_code == 200
    assert response.json["data"]["email"] == NEW_USER["email"]


@pytest.mark.parametrize("email", [NEW_USER["email"], "nobody@example.com"])
def test_login_gives_same_error_for_wrong_password_and_unknown_email(client, email):
    client.post("/api/auth/register", json=NEW_USER)
    response = client.post("/api/auth/login", json={"email": email, "password": "wrong-password"})

    assert response.status_code == 401
    assert response.json["error"]["message"] == "Invalid email or password."


@pytest.mark.parametrize("headers", [{}, {"Authorization": "Bearer not-a-real-token"}])
def test_protected_route_needs_valid_token(client, headers):
    response = client.get("/api/auth/me", headers=headers)

    assert response.status_code == 401


def test_login_is_rate_limited(client):
    body = {"email": "nobody@example.com", "password": "wrong-password"}
    statuses = [client.post("/api/auth/login", json=body).status_code for _ in range(21)]

    assert statuses == [401] * 20 + [429]
