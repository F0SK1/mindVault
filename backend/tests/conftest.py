import models
import pytest
from config import TEST_DATABASE_URL
from database import get_session
from fastapi.testclient import TestClient
from main import app
from sqlalchemy.engine import make_url
from sqlmodel import SQLModel, Session, create_engine

test_database_name = make_url(TEST_DATABASE_URL).database
assert (
    test_database_name is not None and test_database_name.endswith("_test")
), "TEST_DATABASE_URL must point to a database whose name ends with '_test'."

test_engine = create_engine(TEST_DATABASE_URL, pool_pre_ping=True)


@pytest.fixture
def session():
    SQLModel.metadata.drop_all(test_engine)
    SQLModel.metadata.create_all(test_engine)

    try:
        with Session(test_engine) as test_session:
            yield test_session
    finally:
        SQLModel.metadata.drop_all(test_engine)


@pytest.fixture
def client(session):
    def override_get_session():
        yield session

    app.dependency_overrides[get_session] = override_get_session

    try:
        yield TestClient(app)
    finally:
        app.dependency_overrides.clear()
