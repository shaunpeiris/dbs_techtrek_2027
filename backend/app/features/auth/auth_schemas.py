from typing import Annotated

from pydantic import AfterValidator, BaseModel, EmailStr, Field, StringConstraints
from pydantic_core import PydanticCustomError


def check_password_size(password):
    # bcrypt cannot handle more than 72 bytes
    if len(password.encode()) > 72:
        raise PydanticCustomError("password_too_long", "Password is too long")
    return password


Password = Annotated[str, AfterValidator(check_password_size)]


class RegisterRequest(BaseModel):
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)]
    email: EmailStr
    password: Password = Field(min_length=8)


class LoginRequest(BaseModel):
    email: EmailStr
    password: Password
