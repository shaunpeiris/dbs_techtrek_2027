"""Deletes the local database and builds it again with demo data."""

import sys
from pathlib import Path

from pymysql.constants import CLIENT

from app.config import load_config
from app.db.connection import open_connection

SQL_FOLDER = Path(__file__).parent


def setup_database(with_demo_data=True):
    config = load_config()
    if config["APP_ENV"] == "production":
        raise RuntimeError("This deletes all data, so it will not run in production.")

    name = config["DB_NAME"]
    scripts = [
        f"DROP DATABASE IF EXISTS `{name}`; CREATE DATABASE `{name}`; USE `{name}`",
        (SQL_FOLDER / "schema.sql").read_text(encoding="utf-8"),
    ]
    if with_demo_data:
        scripts.append((SQL_FOLDER / "seed.sql").read_text(encoding="utf-8"))

    with open_connection(config, client_flag=CLIENT.MULTI_STATEMENTS) as db, db.cursor() as cursor:
        for script in scripts:
            cursor.execute(script)
            # Check every statement, so no error is missed
            while cursor.nextset():
                pass


def database_exists():
    config = load_config()
    with open_connection(config) as db, db.cursor() as cursor:
        return cursor.execute("SHOW DATABASES LIKE %s", (config["DB_NAME"],)) > 0


if __name__ == "__main__":
    if "--if-missing" in sys.argv and database_exists():
        print("Database already exists, so it was left as it is.")
    else:
        setup_database()
        print("Database ready. Log in with demo@techtrek.dev / Password123!")
