from app.common.api_error import ApiError
from app.features.accounts import accounts_repository


def list_accounts(user_id):
    return accounts_repository.list_accounts(user_id)


def get_account(account_id, user_id):
    account = accounts_repository.find_account(account_id, user_id)
    if not account:
        raise account_not_found()
    return account


def create_account(user_id, name, account_type, balance):
    account_id = accounts_repository.create_account(user_id, name, account_type, balance)
    return get_account(account_id, user_id)


def update_account(account_id, user_id, name, account_type, balance):
    accounts_repository.update_account(account_id, user_id, name, account_type, balance)
    return get_account(account_id, user_id)


def delete_account(account_id, user_id):
    if not accounts_repository.delete_account(account_id, user_id):
        raise account_not_found()


def account_not_found():
    return ApiError(404, "ACCOUNT_NOT_FOUND", "Account not found.")
