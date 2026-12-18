# Architecture

```mermaid
flowchart LR
  user([User]) --> frontend[React + Axios]
  frontend -- JSON over HTTP --> backend[Flask REST API]
  backend -- SQL --> db[(MySQL)]

  repo[GitHub repository] --> ci[GitHub Actions]
  ci -- publishes the frontend --> pages[GitHub Pages]
```

A request passes through the backend one layer at a time:

```mermaid
flowchart LR
  routes[Routes: HTTP] --> service[Service: rules] --> repository[Repository: SQL] --> db[(MySQL)]
```

## Decisions

**Flask, not Express or Java.**
Flask needs very little code for an API, and Python is quick to read and write.
Java needs more setup than a hackathon allows. Express would work too, but the team would lose Python's data libraries.

**MySQL, not MongoDB.**
Banking data has clear links: a user owns accounts. MySQL protects those links and stores money exactly with `DECIMAL`.
MongoDB suits data whose shape keeps changing, which is not the case here.

**A login token in the header, not a cookie.**
The server does not need to remember logins, and other websites cannot use the token by tricking the browser (CSRF).
The catch: harmful script running on our page (XSS) could read the token from `sessionStorage`. We lower that risk with React's built-in escaping, no outside scripts, a 60-minute limit and `sessionStorage`, which is cleared when the tab closes.
Logging out only removes the token from the browser, so a stolen token works until it expires. For a real bank we would use `HttpOnly` cookies and tokens that can be cancelled.

**An app factory and Blueprints, not one big `app.py`.**
Each feature registers its own routes, so teammates rarely edit the same file.
Tests can also create a fresh app each time.

**Folders by feature, not by file type.**
Everything about accounts is in one folder, so it is easy to find, copy or delete.
Folders such as `controllers/` and `models/` spread one change across the whole project.

**Plain SQL, not an ORM.**
Everyone can see exactly what runs, and there is no extra library to learn.
The catch is a little more typing. Values are always passed separately (`%s`), which prevents SQL injection.

**pydantic for checking requests, not `if` statements.**
Each request body is described once, and every mistake is reported with its field name.
Checks written by hand are easy to forget.

## Security

How the template covers the main OWASP Top 10 risks:

| Risk                      | What we do                                                                    |
| ------------------------- | ----------------------------------------------------------------------------- |
| Broken access control     | Every account query also checks `user_id`                                     |
| Weak cryptography         | Passwords are hashed with bcrypt and never returned                           |
| Injection                 | SQL values are passed separately, and request bodies are checked              |
| Security misconfiguration | Security headers, a list of allowed websites, no example secret in production |
| Outdated packages         | Dependabot, `npm audit` and `pip-audit`                                       |
| Login attacks             | 20 tries per minute, and the same message for a wrong email or password       |
| Logging failures          | Every request is logged, without passwords or tokens                          |

Login attempts are counted in memory, so the count restarts with the server. If you run several copies of the server, give Flask-Limiter a shared store such as Redis. Attempts are also counted per network address, so behind a proxy, set up Flask's `ProxyFix` or all visitors will share one limit.

On a real server, set `APP_ENV=production` and `FLASK_DEBUG=0`, and use a MySQL user that can only reach this one database.

## Reliability

- **Health check:** `GET /api/health` returns 200 when the server and database work, and 503 when the database is down. A monitoring tool can call it to measure downtime.
- **Logs:** each request is one line of JSON with its path, status and duration, so slow or failing endpoints are easy to find.
- **Errors:** every error has the same shape, so the frontend can always show a clear message.
- **When the database is down:** users see "The service is temporarily unavailable. Please try again shortly." If they refresh the page, they go to the login page until the database is back. The server keeps running and recovers by itself.
