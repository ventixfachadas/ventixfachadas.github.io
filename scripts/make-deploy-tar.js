const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const project = path.resolve(__dirname, "..");
const out = path.resolve(project, "..", "ventix-deploy.tar.gz");

if (fs.existsSync(out)) fs.unlinkSync(out);

const args = [
  "-czf",
  out,
  "--exclude=./node_modules",
  "--exclude=./.next",
  "--exclude=./.git",
  "--exclude=./.env.local",
  "--exclude=./ventix-web.tar.gz",
  "--exclude=./ventix-deploy.tar.gz",
  ".",
];

const result = spawnSync("tar", args, {
  cwd: project,
  stdio: "inherit",
  shell: false,
});

if (result.status !== 0) {
  console.error("tar failed", result.status, result.error);
  process.exit(result.status || 1);
}

const size = fs.statSync(out).size;
console.log("OK", out);
console.log("SIZE_MB", (size / 1024 / 1024).toFixed(2));
