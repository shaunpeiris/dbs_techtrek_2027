from flask import Blueprint, g

from app.common.api_response import success
from app.common.require_auth import require_auth
from app.common.validate_body import validate_body
from app.features.auth import auth_service
from app.features.auth.auth_schemas import LoginRequest, RegisterRequest

auth_blueprint = Blueprint("auth", __name__)


@auth_blueprint.post("/register")
@validate_body(RegisterRequest)
def register(body):
    return success(auth_service.register(body.name, body.email, body.password), 201)


@auth_blueprint.post("/login")
@validate_body(LoginRequest)
def login(body):
    return success(auth_service.login(body.email, body.password))


@auth_blueprint.get("/me")
@require_auth
def get_current_user():
    return success(g.current_user)
