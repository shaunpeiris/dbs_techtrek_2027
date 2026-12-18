from flask import Blueprint, g

from app.common.api_response import success
from app.common.require_auth import require_auth
from app.common.validate_body import validate_body
from app.features.accounts import accounts_service
from app.features.accounts.accounts_schemas import AccountRequest

accounts_blueprint = Blueprint("accounts", __name__)


@accounts_blueprint.get("")
@require_auth
def list_accounts():
    return success(accounts_service.list_accounts(g.current_user["id"]))


@accounts_blueprint.post("")
@require_auth
@validate_body(AccountRequest)
def create_account(body):
    account = accounts_service.create_account(
        g.current_user["id"], body.name, body.type, body.balance
    )
    return success(account, 201)


@accounts_blueprint.get("/<int:account_id>")
@require_auth
def get_account(account_id):
    return success(accounts_service.get_account(account_id, g.current_user["id"]))


@accounts_blueprint.put("/<int:account_id>")
@require_auth
@validate_body(AccountRequest)
def update_account(account_id, body):
    account = accounts_service.update_account(
        account_id, g.current_user["id"], body.name, body.type, body.balance
    )
    return success(account)


@accounts_blueprint.delete("/<int:account_id>")
@require_auth
def delete_account(account_id):
    accounts_service.delete_account(account_id, g.current_user["id"])
    return success()
