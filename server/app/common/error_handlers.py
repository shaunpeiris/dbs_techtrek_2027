import traceback

from flask import current_app
from werkzeug.exceptions import HTTPException

from app.common.api_error import ApiError
from app.common.api_response import error


def register_error_handlers(app):
    app.register_error_handler(ApiError, handle_api_error)
    app.register_error_handler(HTTPException, handle_http_error)
    app.register_error_handler(Exception, handle_unexpected_error)


def handle_api_error(exception):
    return error(exception.status, exception.code, exception.message, exception.details)


def handle_http_error(exception):
    # Turns "Not Found" into "NOT_FOUND"
    code = exception.name.upper().replace(" ", "_")
    return error(exception.code, code, exception.description)


def handle_unexpected_error(exception):
    current_app.logger.exception("Unexpected error")
    # Only developers should see what went wrong inside the server
    details = traceback.format_exception(exception) if current_app.debug else []
    return error(500, "INTERNAL_ERROR", "Something went wrong. Please try again.", details)
