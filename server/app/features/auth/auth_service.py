from datetime import UTC, datetime, timedelta

import bcrypt
import jwt
from flask import current_app
from pymysql.err import IntegrityError

from app.common.api_error import ApiError
from app.features.auth import auth_repository

JWT_ALGORITHM = "HS256"


def register(name, email, password):
    password_hash = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
    try:
        user_id = auth_repository.create_user(name, email, password_hash)
    except IntegrityError as error:
        raise ApiError(409, "EMAIL_TAKEN", "An account with this email already exists.") from error
    return start_session(user_id)


def login(email, password):
    found = auth_repository.find_login_by_email(email)
    # One message for both cases, so it does not reveal which emails are registered
    if not found or not bcrypt.checkpw(password.encode(), found["password_hash"].encode()):
        raise ApiError(401, "INVALID_CREDENTIALS", "Invalid email or password.")
    return start_session(found["id"])


def start_session(user_id):
    expires_at = datetime.now(UTC) + timedelta(minutes=current_app.config["JWT_EXPIRY_MINUTES"])
    token = jwt.encode(
        {"sub": str(user_id), "exp": expires_at},
        current_app.config["JWT_SECRET"],
        algorithm=JWT_ALGORITHM,
    )
    return {"token": token, "user": auth_repository.find_user_by_id(user_id)}


def get_user_from_token(token):
    try:
        payload = jwt.decode(token, current_app.config["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
    except jwt.InvalidTokenError:
        payload = None

    user = auth_repository.find_user_by_id(payload["sub"]) if payload else None
    if not user:
        raise ApiError(401, "UNAUTHORIZED", "Please log in to continue.")
    return user
