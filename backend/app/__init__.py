from flask import Flask
from flask_cors import CORS
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

from app.common.error_handlers import register_error_handlers
from app.common.logger import setup_logging
from app.common.security_headers import add_security_headers
from app.config import load_config
from app.db.connection import close_db
from app.features.accounts.accounts_routes import accounts_blueprint
from app.features.auth.auth_routes import auth_blueprint
from app.features.health.health_routes import health_blueprint


def create_app():
    app = Flask(__name__)
    app.config.update(load_config())

    setup_logging(app)
    register_error_handlers(app)
    app.after_request(add_security_headers)
    app.teardown_appcontext(close_db)
    CORS(app, origins=app.config["CORS_ORIGINS"])

    # Slows down anyone trying to guess passwords
    limiter = Limiter(get_remote_address, app=app, storage_uri="memory://")
    limiter.limit(
        "20 per minute",
        methods=["POST"],
        error_message="Too many attempts. Please wait a minute and try again.",
    )(auth_blueprint)

    # Add new features here
    app.register_blueprint(health_blueprint, url_prefix="/api/health")
    app.register_blueprint(auth_blueprint, url_prefix="/api/auth")
    app.register_blueprint(accounts_blueprint, url_prefix="/api/accounts")

    return app
