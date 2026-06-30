import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.config import settings
from app.core.database import Base, get_db
from app.main import app

SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db

Base.metadata.create_all(bind=engine)

client = TestClient(app)


def test_register_user():
    response = client.post(
        "/api/v1/users/register",
        json={"email": "test@example.com", "password": "test123456", "name": "Test User"}
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "test@example.com"
    assert data["name"] == "Test User"
    assert "id" in data


def test_register_user_duplicate_email():
    response = client.post(
        "/api/v1/users/register",
        json={"email": "test@example.com", "password": "test123456", "name": "Test User"}
    )
    assert response.status_code == 400
    assert response.json()["detail"] == "Email already registered"


def test_login_user():
    response = client.post(
        "/api/v1/users/login",
        json={"email": "test@example.com", "password": "test123456"}
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_user_invalid_password():
    response = client.post(
        "/api/v1/users/login",
        json={"email": "test@example.com", "password": "wrongpassword"}
    )
    assert response.status_code == 401


def test_get_current_user():
    login_response = client.post(
        "/api/v1/users/login",
        json={"email": "test@example.com", "password": "test123456"}
    )
    token = login_response.json()["access_token"]

    response = client.get(
        "/api/v1/users/me",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "test@example.com"