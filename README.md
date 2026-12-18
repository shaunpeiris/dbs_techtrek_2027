# TechTrek Starter Template

A full-stack starter for a hackathon team: log in, manage bank accounts and see a dashboard.
Copy the `accounts` feature to build your own.

## Tech stack

| Layer      | Choice                                              |
| ---------- | --------------------------------------------------- |
| Frontend   | React (Vite), React Router, Axios                   |
| Backend    | Python 3.12, Flask                                  |
| Database   | MySQL 8                                             |
| Login      | Email and password, bcrypt, JWT                     |
| Testing    | pytest, Vitest, React Testing Library, Postman      |
| Code style | ruff for Python, ESLint and Prettier for JavaScript |
| CI/CD      | GitHub Actions, GitHub Pages                        |

## Prerequisites

- [Node.js LTS](https://nodejs.org) (the version in `.nvmrc`)
- [Python 3.12](https://www.python.org/downloads/) or newer (Anaconda works too)
- MySQL 8, from [WAMP](https://www.wampserver.com/en/) or the [MySQL website](https://dev.mysql.com/downloads/mysql/)
- [Git](https://git-scm.com) and [Postman](https://www.postman.com/downloads/)
- Optional: GitHub Desktop, and HeidiSQL to look inside the database

## Quick start

1. Start MySQL. With WAMP, open it and wait for the icon to turn green.
2. Run:

   ```bash
   git clone <your-repo-url>
   cd <your-repo-folder>
   npm run dev
   ```

3. Open http://localhost:5173 and log in with `demo@techtrek.dev` / `Password123!`.

The first run installs everything, asks for your MySQL password and creates the database. After that, `npm run dev` just starts the app.

When a teammate adds a package, run `npm run setup` after you pull.

**Something not working?**

- _Access denied for user_: `DB_USER` or `DB_PASSWORD` in `backend/.env` is wrong.
- _Can't connect to MySQL server_ or _temporarily unavailable_: MySQL is not running.
- _Port 5000 is in use on a Mac_: turn off AirPlay Receiver in System Settings.
- _Unknown column_ or _table doesn't exist_: a teammate changed the tables. Run `npm run db:setup`, which deletes your local data.

## Where to find things

| Looking for...                   | Go to                                                  |
| -------------------------------- | ------------------------------------------------------ |
| Pages and how they look          | `frontend/src/features/`                               |
| Buttons, cards, header, footer   | `frontend/src/components/`                             |
| API: every address in one list   | `docs/api-contract.md`                                 |
| API: code that receives requests | `backend/app/features/`, files ending in `_routes.py`  |
| API: code that sends requests    | `frontend/src/features/`, files ending in `Api.js`     |
| Rules, such as who can see what  | `backend/app/features/`, files ending in `_service.py` |
| Database tables and demo data    | `backend/app/db/`                                      |
| Passwords and settings           | `backend/.env`                                         |

VS Code hides installed packages, and groups the settings files under `package.json` and `requirements.txt`. Click the arrow beside them to see the rest.

## Project structure

```
├── .github/                  GitHub Actions, Dependabot, pull request template
├── frontend/                 React app
│   ├── public/favicon.svg    Logo, used in the browser tab and the header
│   └── src/
│       ├── app/              App setup, the list of pages, login check
│       ├── config/           App name and API address
│       ├── styles/           Colours, fonts, spacing and base styles
│       ├── components/ui/    Buttons, cards, tables and other shared parts
│       ├── components/layout/ Header, footer and page layout
│       ├── api/              The one place that talks to the backend
│       ├── features/         One folder per feature: auth, accounts, dashboard
│       └── pages/            Pages that do not belong to a feature
├── backend/                  Flask API
│   ├── app/
│   │   ├── __init__.py       Puts the app together
│   │   ├── config.py         Reads backend/.env
│   │   ├── db/               Database connection, tables and demo data
│   │   ├── common/           Shared code: responses, errors, login check, logs
│   │   └── features/         One folder per feature: auth, accounts, health
│   └── tests/                One test file per feature
├── scripts/                  First-time setup, and running Python for npm
├── docs/                     Architecture, API contract, Postman collection
└── package.json              Commands that run both apps
```

Each backend feature has the same four files, and each one has a single job:

| File              | Job                                         |
| ----------------- | ------------------------------------------- |
| `*_routes.py`     | Receives the request and sends the response |
| `*_schemas.py`    | Says what a valid request body looks like   |
| `*_service.py`    | Holds the business rules                    |
| `*_repository.py` | Runs the SQL. SQL does not go anywhere else |

## How to add a new feature

This example adds a feature called `goals`.

**Backend**

1. Add a `CREATE TABLE goals` statement to `backend/app/db/schema.sql`, then run `npm run db:setup`. This deletes the data in your local database.
2. Copy `backend/app/features/accounts` to `backend/app/features/goals`. Rename the files, then replace `account` with `goal` everywhere inside them (also `Account` and `ACCOUNT`).
3. Register `goals_blueprint` in `backend/app/__init__.py`, next to the others.
4. Copy `backend/tests/test_accounts.py` to `test_goals.py` and replace the same words.

**Frontend**

1. Copy `frontend/src/features/accounts` to `frontend/src/features/goals`. Rename the files and replace the same words.
2. Add the page to `frontend/src/app/routes.jsx`.
3. Add a link to it in `frontend/src/components/layout/SiteHeader.jsx`.

**Finish**

1. Change the fields to what your feature needs.
2. Add the new endpoints to `docs/api-contract.md` and the Postman collection.
3. Run `npm run format`, `npm run lint` and `npm test`.

## Design system

- Colours, fonts and spacing: `frontend/src/styles/tokens.css`
- App name: `frontend/src/config/appConfig.js`
- API address: `frontend/.env`
- Logo: `frontend/public/favicon.svg`. It holds its own copy of the brand colour, because an image file cannot read `tokens.css`.

## Scripts

Run these from the main folder.

| Command                | What it does                                                         |
| ---------------------- | -------------------------------------------------------------------- |
| `npm run dev`          | Starts the backend (port 5000) and the frontend (port 5173)          |
| `npm run setup`        | Installs packages and anything else that is missing. Keeps your data |
| `npm run db:setup`     | **Deletes** the local database and builds it again with demo data    |
| `npm test`             | Runs all tests, using a separate `techtrek_test` database            |
| `npm run lint`         | Looks for mistakes in the code                                       |
| `npm run format`       | Tidies up the code style                                             |
| `npm run format:check` | Checks the code style without changing anything                      |
| `npm run build`        | Builds the frontend for production                                   |

## CI/CD

- **CI** (`ci.yml`) runs on every pull request and every push to `main`. It checks style, runs the tests, builds the frontend and looks for packages with known security problems.
- **Deploy** (`deploy.yml`) runs after CI passes on `main` and publishes the frontend to GitHub Pages.

One-time setup on GitHub:

1. In **Settings → Pages**, set the source to **GitHub Actions**.
2. If you host the backend somewhere, go to **Settings → Secrets and variables → Actions → Variables** and add `VITE_API_BASE_URL`, for example `https://your-server.com/api`. Also add the Pages address to `CORS_ORIGINS` on that server.

GitHub Pages only hosts the frontend. Without `VITE_API_BASE_URL`, the site shows an "API not connected" message.

## Git workflow

1. Create a branch for each piece of work: `git switch -c savings-goals`
2. Commit small changes often. Say what changed in plain words, such as "Add savings goals page" or "Fix login error message".
3. Open a pull request into `main` and wait for CI to pass.
4. Before changing an endpoint, agree on it in `docs/api-contract.md` so frontend and backend stay in sync.
