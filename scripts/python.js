// Runs the project's own Python inside the backend folder, so nobody has to activate it first
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const isWindows = process.platform === "win32";
const python = resolve(".venv", isWindows ? "Scripts/python.exe" : "bin/python");

if (!existsSync(python)) {
  console.error("The project is not set up yet. Run: npm run setup");
  process.exit(1);
}

const result = spawnSync(python, process.argv.slice(2), { cwd: "backend", stdio: "inherit" });
process.exit(result.status ?? 1);
