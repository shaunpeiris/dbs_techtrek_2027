def test_health_is_ok_when_database_is_up(client):
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json["data"] == {"status": "ok", "database": "ok"}
    assert response.headers["X-Content-Type-Options"] == "nosniff"


def test_health_is_503_when_database_is_down(client):
    client.application.config["DB_PORT"] = 1
    response = client.get("/api/health")

    assert response.status_code == 503
    assert response.json["error"]["code"] == "DATABASE_UNAVAILABLE"


def test_unknown_url_returns_json_404(client):
    response = client.get("/api/nothing-here")

    assert response.status_code == 404
    assert response.json["error"]["code"] == "NOT_FOUND"
