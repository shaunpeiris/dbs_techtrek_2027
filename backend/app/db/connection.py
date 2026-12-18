import pymysql
from flask import current_app, g

from app.common.api_error import ApiError


def open_connection(config, **options):
    return pymysql.connect(
        host=config["DB_HOST"],
        port=config["DB_PORT"],
        user=config["DB_USER"],
        password=config["DB_PASSWORD"],
        cursorclass=pymysql.cursors.DictCursor,
        connect_timeout=5,
        # Each query saves straight away. If several changes must succeed together,
        # such as a transfer, call get_db().begin() before them and get_db().commit() after.
        autocommit=True,
        # Keeps times the same on every laptop and server
        init_command="SET time_zone = '+00:00'",
        **options,
    )


def get_db():
    """Returns the database connection for the current request."""
    if "db" not in g:
        try:
            g.db = open_connection(current_app.config, database=current_app.config["DB_NAME"])
        except pymysql.err.OperationalError as error:
            current_app.logger.error("Database connection failed: %s", error)
            raise ApiError(
                503,
                "DATABASE_UNAVAILABLE",
                "The service is temporarily unavailable. Please try again shortly.",
            ) from error
    return g.db


def close_db(_error=None):
    db = g.pop("db", None)
    if db is not None:
        db.close()
