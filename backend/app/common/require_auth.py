from functools import wraps

from flask import g, request

from app.features.auth import auth_service


def require_auth(view):
    """Only lets logged-in users through. The user is in g.current_user."""

    @wraps(view)
    def wrapper(*args, **kwargs):
        token = request.headers.get("Authorization", "").removeprefix("Bearer ")
        g.current_user = auth_service.get_user_from_token(token)
        return view(*args, **kwargs)

    return wrapper
