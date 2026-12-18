from functools import wraps

from flask import request
from pydantic import ValidationError

from app.common.api_error import ApiError


def validate_body(model):
    """Checks the request body, then passes it on as `body`."""

    def decorator(view):
        @wraps(view)
        def wrapper(*args, **kwargs):
            try:
                body = model.model_validate(request.get_json())
            except ValidationError as error:
                details = [
                    {"field": ".".join(map(str, item["loc"])), "message": item["msg"]}
                    for item in error.errors()
                ]
                raise ApiError(
                    422, "VALIDATION_ERROR", "Please check the highlighted fields.", details
                ) from error
            return view(*args, body=body, **kwargs)

        return wrapper

    return decorator
