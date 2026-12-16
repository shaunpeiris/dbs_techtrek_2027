# API contract

Local address: `http://localhost:5000/api`

Frontend and backend both follow this document. Change it first, then the code.

## Response format

Every response has the same three fields.

```json
{ "success": true, "data": {}, "error": null }
```

```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the highlighted fields.",
    "details": [{ "field": "email", "message": "value is not a valid email address" }]
  }
}
```

The examples below only show what goes inside `data`.

## Errors

| Status | Code                     | When                                           |
| ------ | ------------------------ | ---------------------------------------------- |
| 400    | `BAD_REQUEST`            | The body is not valid JSON                     |
| 401    | `UNAUTHORIZED`           | The token is missing, wrong or expired         |
| 401    | `INVALID_CREDENTIALS`    | Wrong email or password                        |
| 404    | `NOT_FOUND`              | The URL does not exist                         |
| 404    | `ACCOUNT_NOT_FOUND`      | No such account, or it belongs to someone else |
| 405    | `METHOD_NOT_ALLOWED`     | The URL does not support this method           |
| 409    | `EMAIL_TAKEN`            | The email is already registered                |
| 415    | `UNSUPPORTED_MEDIA_TYPE` | The request was not sent as JSON               |
| 422    | `VALIDATION_ERROR`       | One or more fields are invalid                 |
| 429    | `TOO_MANY_REQUESTS`      | More than 20 login or register calls a minute  |
| 500    | `INTERNAL_ERROR`         | Something broke on the server                  |
| 503    | `DATABASE_UNAVAILABLE`   | The database is down                           |

## Login token

Endpoints marked 🔒 need this header:

```
Authorization: Bearer <token>
```

## Health

### `GET /health`

Returns `200`:

```json
{ "status": "ok", "database": "ok" }
```

Returns `503` when the database is down.

## Auth

### `POST /auth/register`

```json
{ "name": "Alex Tan", "email": "alex@example.com", "password": "Password123!" }
```

- `name`: 1 to 100 characters
- `email`: a valid email address
- `password`: at least 8 characters, at most 72 bytes

Returns `201`:

```json
{
  "token": "eyJhbGciOi...",
  "user": { "id": 2, "name": "Alex Tan", "email": "alex@example.com" }
}
```

### `POST /auth/login`

```json
{ "email": "demo@techtrek.dev", "password": "Password123!" }
```

Returns `200` with the same `data` as register.

### `GET /auth/me` 🔒

Returns `200`:

```json
{ "id": 1, "name": "Demo User", "email": "demo@techtrek.dev" }
```

## Accounts 🔒

Users can only reach their own accounts.

An account looks like this:

```json
{
  "id": 1,
  "name": "Everyday Savings",
  "type": "savings",
  "balance": "8450.75",
  "created_at": "Wed, 16 Dec 2026 04:00:00 GMT",
  "updated_at": "Wed, 16 Dec 2026 04:00:00 GMT"
}
```

`balance` is text, not a number, so cents are never lost to rounding.

Create and update both take this body:

```json
{ "name": "Holiday fund", "type": "savings", "balance": "250.50" }
```

- `name`: 1 to 100 characters
- `type`: `savings`, `current` or `fixed_deposit`
- `balance`: 0 to 9999999999.99, with up to 2 decimal places

| Request                 | Returns                        |
| ----------------------- | ------------------------------ |
| `GET /accounts`         | `200` with a list of accounts  |
| `POST /accounts`        | `201` with the new account     |
| `GET /accounts/<id>`    | `200` with the account         |
| `PUT /accounts/<id>`    | `200` with the updated account |
| `DELETE /accounts/<id>` | `200` with `null`              |
