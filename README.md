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
- [Python 3.12](https://www.python.org/downloads/) (or Anaconda)
- [MySQL 8](https://dev.mysql.com/downloads/mysql/), running on your computer. Remember the root password you choose.
- [Git](https://git-scm.com) and [Postman](https://www.postman.com/downloads/)
- Optional: GitHub Desktop, and HeidiSQL to look inside the database

## Quick start

**1. Clone the repository and open the folder**

```bash
git clone <your-repo-url>
cd <your-repo-folder>
```

**2. Create a Python environment and turn it on**

```bash
# Windows (PowerShell)
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1

# macOS / Linux
python3.12 -m venv .venv
source .venv/bin/activate

# Anaconda
conda create -n techtrek python=3.12
conda activate techtrek
```

Turn it on again each time you open a new terminal.

**3. Install everything**

```bash
pip install -r server/requirements-dev.txt
npm install
npm install --prefix client
```

**4. Create your settings files**

```bash
# Windows (PowerShell)
copy server\.env.example server\.env
copy client\.env.example client\.env

# macOS / Linux
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Open `server/.env` and set `DB_PASSWORD` to your MySQL password.

**5. Create the database and start the app**

```bash
npm run db:setup
npm run dev
```

Open http://localhost:5173 and log in with `demo@techtrek.dev` / `Password123!`.

**Something not working?**

- _Running scripts is disabled_ (Windows): run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, then try again.
- _Missing settings: DB_PASSWORD_: your MySQL user has no password. Give it one, then add it to `server/.env`.
- _Access denied for user_: `DB_USER` or `DB_PASSWORD` in `server/.env` is wrong.
- _Can't connect to MySQL server_: MySQL is not running.
- _Port 5000 is in use on a Mac_: turn off AirPlay Receiver in System Settings.

## Project structure

```
├── .github/                  GitHub Actions, Dependabot, pull request template
├── client/                   React app
│   ├── public/favicon.svg    Logo, used in the browser tab and the header
│   └── src/
│       ├── app/              App setup, the list of pages, login check
│       ├── config/           App name and API address
│       ├── styles/           Colours, fonts, spacing and base styles
│       ├── components/ui/    Buttons, cards, tables and other shared parts
│       ├── components/layout/ Header, footer and page layout
│       ├── api/              The one place that talks to the server
│       ├── features/         One folder per feature: auth, accounts, dashboard
│       └── pages/            Pages that do not belong to a feature
├── server/                   Flask API
│   ├── app/
│   │   ├── __init__.py       Puts the app together
│   │   ├── config.py         Reads server/.env
│   │   ├── db/               Database connection, tables and demo data
│   │   ├── common/           Shared code: responses, errors, login check, logs
│   │   └── features/         One folder per feature: auth, accounts, health
│   └── tests/                One test file per feature
├── docs/                     Architecture, API contract, Postman collection
└── package.json              Commands that run both apps
```

Each server feature has the same four files, and each one has a single job:

| File              | Job                                         |
| ----------------- | ------------------------------------------- |
| `*_routes.py`     | Receives the request and sends the response |
| `*_schemas.py`    | Says what a valid request body looks like   |
| `*_service.py`    | Holds the business rules                    |
| `*_repository.py` | Runs the SQL. SQL does not go anywhere else |

## How to add a new feature

This example adds a feature called `goals`.

**Server**

1. Add a `CREATE TABLE goals` statement to `server/app/db/schema.sql`, then run `npm run db:setup`. This deletes the data in your local database.
2. Copy `server/app/features/accounts` to `server/app/features/goals`. Rename the files, then replace `account` with `goal` everywhere inside them (also `Account` and `ACCOUNT`).
3. Register `goals_blueprint` in `server/app/__init__.py`, next to the others.
4. Copy `server/tests/test_accounts.py` to `test_goals.py` and replace the same words.

**Client**

1. Copy `client/src/features/accounts` to `client/src/features/goals`. Rename the files and replace the same words.
2. Add the page to `client/src/app/routes.jsx`.
3. Add a link to it in `client/src/components/layout/SiteHeader.jsx`.

**Finish**

1. Change the fields to what your feature needs.
2. Add the new endpoints to `docs/api-contract.md` and the Postman collection.
3. Run `npm run format`, `npm run lint` and `npm test`.

## Design system

- Colours, fonts and spacing: `client/src/styles/tokens.css`
- App name: `client/src/config/appConfig.js`
- API address: `client/.env`
- Logo: `client/public/favicon.svg`. It holds its own copy of the brand colour, because an image file cannot read `tokens.css`.

## Scripts

Run these from the main folder with the Python environment turned on.

| Command                | What it does                                                      |
| ---------------------- | ----------------------------------------------------------------- |
| `npm run dev`          | Starts the server (port 5000) and the client (port 5173)          |
| `npm run db:setup`     | **Deletes** the local database and builds it again with demo data |
| `npm test`             | Runs all tests, using a separate `techtrek_test` database         |
| `npm run lint`         | Looks for mistakes in the code                                    |
| `npm run format`       | Tidies up the code style                                          |
| `npm run format:check` | Checks the code style without changing anything                   |
| `npm run build`        | Builds the client for production                                  |

## CI/CD

- **CI** (`ci.yml`) runs on every pull request and every push to `main`. It checks style, runs the tests, builds the client and looks for packages with known security problems.
- **Deploy** (`deploy.yml`) runs after CI passes on `main` and publishes the client to GitHub Pages.

One-time setup on GitHub:

1. In **Settings → Pages**, set the source to **GitHub Actions**.
2. If you host the server somewhere, go to **Settings → Secrets and variables → Actions → Variables** and add `VITE_API_BASE_URL`, for example `https://your-server.com/api`. Also add the Pages address to `CORS_ORIGINS` on that server.

GitHub Pages only hosts the frontend. Without `VITE_API_BASE_URL`, the site shows an "API not connected" message.

## Git workflow

1. Create a branch for each piece of work: `git switch -c feat/savings-goals`
2. Commit small changes often. Start each message with its type:
   - `feat:` new feature
   - `fix:` bug fix
   - `docs:` documentation
   - `test:` tests
   - `chore:` anything else
3. Open a pull request into `main` and wait for CI to pass.
4. Before changing an endpoint, agree on it in `docs/api-contract.md` so frontend and backend stay in sync.
