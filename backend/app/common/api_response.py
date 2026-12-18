def success(data=None, status=200):
    return {"success": True, "data": data, "error": None}, status


def error(status, code, message, details=None):
    body = {"code": code, "message": message, "details": details or []}
    return {"success": False, "data": None, "error": body}, status
