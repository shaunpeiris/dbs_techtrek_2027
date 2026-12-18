import pytest

SAVINGS = {"name": "Holiday fund", "type": "savings", "balance": "250.50"}


def test_create_read_update_and_delete(client, sign_up):
    headers = sign_up()

    created = client.post("/api/accounts", json=SAVINGS, headers=headers)
    assert created.status_code == 201
    assert created.json["data"]["balance"] == "250.50"
    url = f"/api/accounts/{created.json['data']['id']}"

    assert client.get(url, headers=headers).json["data"]["name"] == "Holiday fund"
    assert len(client.get("/api/accounts", headers=headers).json["data"]) == 1

    updated = client.put(url, json={**SAVINGS, "balance": "300"}, headers=headers)
    assert updated.status_code == 200
    assert updated.json["data"]["balance"] == "300.00"

    assert client.delete(url, headers=headers).status_code == 200
    assert client.get(url, headers=headers).status_code == 404


def test_users_cannot_reach_each_others_accounts(client, sign_up):
    owner = sign_up("owner@example.com")
    stranger = sign_up("stranger@example.com")
    created = client.post("/api/accounts", json=SAVINGS, headers=owner)
    url = f"/api/accounts/{created.json['data']['id']}"

    assert client.get("/api/accounts", headers=stranger).json["data"] == []
    assert client.get(url, headers=stranger).status_code == 404
    assert client.put(url, json={**SAVINGS, "name": "Taken"}, headers=stranger).status_code == 404
    assert client.delete(url, headers=stranger).status_code == 404
    assert client.get(url, headers=owner).json["data"]["name"] == "Holiday fund"


@pytest.mark.parametrize(
    ("field", "value"),
    [("name", ""), ("type", "crypto"), ("balance", "-1"), ("balance", "1.234")],
)
def test_invalid_account_is_rejected(client, sign_up, field, value):
    response = client.post("/api/accounts", json={**SAVINGS, field: value}, headers=sign_up())

    assert response.status_code == 422
    assert response.json["error"]["details"][0]["field"] == field


def test_accounts_need_login(client):
    assert client.get("/api/accounts").status_code == 401
