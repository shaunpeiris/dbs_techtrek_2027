"""Every query checks user_id, so users can only reach their own accounts."""

from app.db.connection import get_db


def list_accounts(user_id):
    with get_db().cursor() as cursor:
        cursor.execute(
            "SELECT id, name, type, balance, created_at, updated_at"
            " FROM accounts WHERE user_id = %s ORDER BY id",
            (user_id,),
        )
        return cursor.fetchall()


def find_account(account_id, user_id):
    with get_db().cursor() as cursor:
        cursor.execute(
            "SELECT id, name, type, balance, created_at, updated_at"
            " FROM accounts WHERE id = %s AND user_id = %s",
            (account_id, user_id),
        )
        return cursor.fetchone()


def create_account(user_id, name, account_type, balance):
    with get_db().cursor() as cursor:
        cursor.execute(
            "INSERT INTO accounts (user_id, name, type, balance) VALUES (%s, %s, %s, %s)",
            (user_id, name, account_type, balance),
        )
        return cursor.lastrowid


def update_account(account_id, user_id, name, account_type, balance):
    with get_db().cursor() as cursor:
        cursor.execute(
            "UPDATE accounts SET name = %s, type = %s, balance = %s WHERE id = %s AND user_id = %s",
            (name, account_type, balance, account_id, user_id),
        )


def delete_account(account_id, user_id):
    """Returns how many accounts were deleted."""
    with get_db().cursor() as cursor:
        return cursor.execute(
            "DELETE FROM accounts WHERE id = %s AND user_id = %s", (account_id, user_id)
        )
