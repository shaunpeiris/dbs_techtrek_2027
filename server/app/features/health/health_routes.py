from flask import Blueprint

from app.common.api_response import success
from app.db.connection import get_db

health_blueprint = Blueprint("health", __name__)


@health_blueprint.get("")
def check_health():
    # If the database is down, get_db() replies with a 503 error for us
    get_db()
    return success({"status": "ok", "database": "ok"})
