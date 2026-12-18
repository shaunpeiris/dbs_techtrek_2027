// Gets the project ready on a new computer. Safe to run again at any time.
import { execSync } from "node:child_process";
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";

// "npm run dev" calls this every time, but only the first time needs the work below
if (process.argv.includes("--first-time-only") && existsSync("backend/.env")) process.exit();

function run(command) {
  execSync(command, { stdio: "inherit" });
}

function stop(message) {
  console.error(`\n${message}`);
  process.exit(1);
}

function findPython() {
  const commands = ["py -3.12", "python3.12", "py -3", "python3", "python"];
  return commands.find((command) => {
    try {
      const check = "import sys; sys.exit(sys.version_info < (3, 12))";
      execSync(`${command} -c "${check}"`, { stdio: "ignore" });
      return true;
    } catch {
      return false;
    }
  });
}

async function askForPassword() {
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  const password = await prompt.question(
    "\nWhat is your MySQL root password? Press Enter if there is none (usual for WAMP): ",
  );
  prompt.close();
  return password;
}

console.log("Installing packages. This can take a few minutes the first time.");
try {
  if (!existsSync(".venv")) {
    const python = findPython();
    if (!python)
      stop("Python 3.12 or newer is missing. Get it from https://www.python.org/downloads/");
    run(`${python} -m venv .venv`);
  }
  run(
    "node scripts/python.js -m pip install --quiet --disable-pip-version-check -r requirements-dev.txt",
  );
  run("npm install --no-fund");
  run("npm install --no-fund --prefix frontend");
} catch {
  stop("Installing packages failed. Check the message above, then run: npm run setup");
}

if (!existsSync("frontend/.env")) copyFileSync("frontend/.env.example", "frontend/.env");

if (!existsSync("backend/.env")) {
  // Quotes keep special characters in the password safe
  const password = (await askForPassword()).replace(/[\\']/g, "\\$&");
  const example = readFileSync("backend/.env.example", "utf8");
  writeFileSync(
    "backend/.env",
    example.replace("DB_PASSWORD=", () => `DB_PASSWORD='${password}'`),
  );
}

try {
  run("node scripts/python.js -m app.db.setup_database --if-missing");
} catch {
  stop(
    "Could not set up the database. Check that MySQL is running and that DB_USER and\n" +
      "DB_PASSWORD in backend/.env are right, then run: npm run setup",
  );
}
