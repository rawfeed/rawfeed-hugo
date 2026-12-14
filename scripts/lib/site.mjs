// serve, build, preview, install, and new.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { CLI, Fail, fail, info, ok, warn } from "./ui.mjs";
import { loadConfig } from "./project.mjs";
import { minify } from "../commands/minify.mjs";

export function run(program, argv) {
  const result = spawnSync(program, argv, { stdio: "inherit" });
  // Stopping a server with Ctrl+C is a normal exit.
  if (result.signal === "SIGINT" || result.status === 130) return;
  if (result.error || result.status !== 0)
    throw new Fail(
      `${[program, ...argv].slice(0, 3).join(" ")} failed` +
        (result.error ? ": " + result.error.message : ""),
      { status: result.status || 1 },
    );
}
const HUGO = process.env.RAWFEED_HUGO || "hugo";
export const hugo = (args) => run(HUGO, args);

const flag = (args, name) => {
  const joined = args.find((arg) => arg.startsWith(name + "="));
  return joined ? joined.slice(name.length + 1) : args.includes(name) ? args[args.indexOf(name) + 1] : undefined;
};

export async function site(command, args) {
  const options = args.map((arg) => arg.replace(/^--outDir(?==|$)/, "--destination")
    .replace(/^--drafts(?==|$)/, "--buildDrafts"));
  if (command === "preview") return run(process.execPath, ["scripts/preview.mjs", ...options]);
  if (command === "serve") {
    const defaults = [];
    if (!flag(options, "--port") && !flag(options, "-p")) defaults.push("--port", "4321");
    if (!options.some((arg) => /^(-D|--buildDrafts)(=|$)/.test(arg))) defaults.push("--buildDrafts");
    return hugo(["server", ...defaults, ...options]);
  }
  const destination = flag(options, "--destination") || flag(options, "-d");
  hugo(["build", ...(!destination ? ["--cleanDestinationDir"] : []), ...options]);
  if (!options.some((arg) => ["--help", "-h"].includes(arg))) {
    const config = loadConfig();
    const baseURL = flag(options, "--baseURL") || flag(options, "-b");
    const base = baseURL ? new URL(baseURL, "https://rawfeed.invalid").pathname : config.siteConfig.base;
    await minify(destination || config.publishDir, base);
  }
}

export function stopServers() {
  const root = fs.realpathSync(".");
  const listing = spawnSync("ps", ["-eo", "pid=,args="], { encoding: "utf8" });
  let stopped = 0;
  for (const line of (listing.stdout || "").split("\n")) {
    const match = line.trim().match(/^(\d+)\s+(?:\S*\/)?(?:hugo(?: server)(?:\s|$)|node scripts\/preview\.mjs(?:\s|$))/);
    if (!match) continue;
    try {
      if (fs.realpathSync("/proc/" + match[1] + "/cwd") !== root) continue;
      process.kill(Number(match[1]), "SIGTERM");
      stopped++;
    } catch (error) {
      if (!["ENOENT", "ESRCH"].includes(error.code)) throw error;
    }
  }
  info(stopped ? "Stopped " + stopped + " Hugo server(s)." : "No Hugo server is running in this project.");
}

export function install() {
  info("Installing dependencies...");
  run("npm", ["install"]);
  ok("Dependencies installed successfully!");
}

export function createSite(directory = "my-site", { force }) {
  const target = path.resolve(directory);
  if (target === process.cwd() || process.cwd().startsWith(target + path.sep))
    fail("Choose a separate site directory");
  if (fs.existsSync(target) && !fs.statSync(target).isDirectory())
    fail(directory + " exists and is not a directory.");
  if (fs.existsSync(target) && fs.readdirSync(target).length && !force)
    fail(`Directory ${directory} is not empty!`, {
      hint: `Use the --force flag to proceed: ${CLI} new ${directory} --force`,
    });
  const entries = fs
    .readdirSync(".")
    .filter(
      (name) =>
        !["node_modules", "public", ".git", "resources", ".hugo_build.lock", "tmp", "headers"].includes(
          name,
        ) &&
        !target.startsWith(path.resolve(name) + path.sep) &&
        target !== path.resolve(name),
    );
  fs.mkdirSync(target, { recursive: true });
  const previous = path.join(target, "rawfeed-backup-" + Date.now());
  for (const name of entries) {
    const dest = path.join(target, name);
    if (fs.existsSync(dest)) {
      fs.mkdirSync(previous, { recursive: true });
      fs.renameSync(dest, path.join(previous, name));
      warn(`Moved existing ${name} to ${path.join(previous, name)}`);
    }
    fs.cpSync(name, dest, { recursive: true });
  }
  if (fs.existsSync(previous))
    warn(
      `Previous files were kept in ${previous}. Delete that folder when you no longer need them.`,
    );
  ok("New rawfeed-hugo site created at " + directory);
  info(`Next: cd ${directory} && npm install`);
}
