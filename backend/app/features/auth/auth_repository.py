from app.db.connection import get_db


def create_user(name, email, password_hash):
    with get_db().cursor() as cursor:
        cursor.execute(
            "INSERT INTO users (name, email, password_hash) VALUES (%s, %s, %s)",
            (name, email, password_hash),
        )
        return cursor.lastrowid


def find_user_by_id(user_id):
    with get_db().cursor() as cursor:
        cursor.execute("SELECT id, name, email FROM users WHERE id = %s", (user_id,))
        return cursor.fetchone()


def find_login_by_email(email):
    """The only query that reads the password hash."""
    with get_db().cursor() as cursor:
        cursor.execute("SELECT id, password_hash FROM users WHERE email = %s", (email,))
        return cursor.fetchone()
