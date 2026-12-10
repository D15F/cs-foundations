import { readdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const vitestEntry = fileURLToPath(new URL("../node_modules/vitest/vitest.mjs", import.meta.url));

const filters = [];
const flags = [];

for (const arg of process.argv.slice(2)) {
  if (arg.startsWith("-")) {
    flags.push(arg);
    continue;
  }
  filters.push(...resolveFilter(arg));
}

const child = spawnSync(process.execPath, [vitestEntry, ...modeArgs(flags), ...filters, ...flags], {
  cwd: repoRoot,
  stdio: "inherit",
});

process.exit(child.status === null ? 1 : child.status);

function modeArgs(flagList) {
  if (flagList.includes("--watch")) {
    return [];
  }
  return ["run"];
}

function resolveFilter(spec) {
  const match = spec.match(/^m(\d+)\/(\d+)$/i);
  if (!match) {
    return [spec];
  }

  const moduleNumber = match[1].padStart(2, "0");
  const exerciseNumber = match[2].padStart(2, "0");
  const modulesDir = join(repoRoot, "modules");
  const moduleDirs = readdirSync(modulesDir).filter((name) => name.startsWith(`m${moduleNumber}-`));

  if (moduleDirs.length === 0) {
    console.error(`No module folder matches m${moduleNumber}.`);
    process.exit(1);
  }

  const paths = [];
  for (const moduleDir of moduleDirs) {
    const exerciseDirs = readdirSync(join(modulesDir, moduleDir)).filter((name) =>
      name.startsWith(`${exerciseNumber}-`),
    );
    for (const exerciseDir of exerciseDirs) {
      paths.push(join("modules", moduleDir, exerciseDir));
    }
  }

  if (paths.length === 0) {
    console.error(`No exercise folder matches ${spec}.`);
    process.exit(1);
  }

  return paths;
}
