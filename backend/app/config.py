import os
from pathlib import Path

from dotenv import load_dotenv

ENV_FILE = Path(__file__).parents[1] / ".env"

REQUIRED_SETTINGS = [
    "APP_ENV",
    "DB_HOST",
    "DB_PORT",
    "DB_USER",
    "DB_NAME",
    "JWT_SECRET",
    "JWT_EXPIRY_MINUTES",
    "CORS_ORIGINS",
]


def load_config():
    load_dotenv(ENV_FILE)

    missing = [name for name in REQUIRED_SETTINGS if not os.getenv(name)]
    if missing:
        raise RuntimeError(
            f"Missing settings: {', '.join(missing)}. Copy backend/.env.example to backend/.env."
        )

    config = {name: os.environ[name] for name in REQUIRED_SETTINGS}
    # Can be blank, which is usual for WAMP
    config["DB_PASSWORD"] = os.getenv("DB_PASSWORD", "")
    config["DB_PORT"] = int(config["DB_PORT"])
    config["JWT_EXPIRY_MINUTES"] = int(config["JWT_EXPIRY_MINUTES"])
    config["CORS_ORIGINS"] = [origin.strip() for origin in config["CORS_ORIGINS"].split(",")]

    if config["APP_ENV"] not in ("development", "production"):
        raise RuntimeError("APP_ENV must be development or production.")

    # The example secret is public, so anyone could forge a login with it
    if config["APP_ENV"] == "production" and config["JWT_SECRET"].startswith("change-me"):
        raise RuntimeError("Set your own JWT_SECRET before running in production.")

    return config
