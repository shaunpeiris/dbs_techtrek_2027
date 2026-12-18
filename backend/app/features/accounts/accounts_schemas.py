from decimal import Decimal
from typing import Annotated, Literal

from pydantic import BaseModel, Field, StringConstraints


class AccountRequest(BaseModel):
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)]
    type: Literal["savings", "current", "fixed_deposit"]
    balance: Decimal = Field(ge=0, max_digits=12, decimal_places=2)
