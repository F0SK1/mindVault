def test_root_returns_app_status(client):
    response = client.get("/")

    assert response.status_code == 200
    assert response.json() == {"app": "MindVault", "status": "ok"}


def test_root_allows_frontend_origin(client):
    response = client.get("/", headers={"Origin": "http://localhost:5173"})

    assert (
        response.headers["access-control-allow-origin"]
        == "http://localhost:5173"
    )


def test_root_does_not_allow_untrusted_origin(client):
    response = client.get("/", headers={"Origin": "http://web-malvada.example"})

    assert "access-control-allow-origin" not in response.headers
