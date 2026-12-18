import json
import logging
import time

from flask import g, request


class JsonFormatter(logging.Formatter):
    def format(self, record):
        entry = {
            "time": self.formatTime(record),
            "level": record.levelname,
            "message": record.getMessage(),
            **getattr(record, "details", {}),
        }
        if record.exc_info:
            entry["traceback"] = self.formatException(record.exc_info)
        return json.dumps(entry)


def setup_logging(app):
    handler = logging.StreamHandler()
    handler.setFormatter(JsonFormatter())
    app.logger.handlers = [handler]
    app.logger.setLevel(logging.INFO)
    # Flask prints its own line for each request, which would repeat ours
    logging.getLogger("werkzeug").setLevel(logging.WARNING)

    @app.before_request
    def start_timer():
        g.started_at = time.perf_counter()

    # Leaves out the body and headers because they can hold passwords and tokens
    @app.after_request
    def log_request(response):
        details = {
            "method": request.method,
            "path": request.path,
            "status": response.status_code,
            "duration_ms": round((time.perf_counter() - g.started_at) * 1000),
        }
        app.logger.info("Request finished", extra={"details": details})
        return response
