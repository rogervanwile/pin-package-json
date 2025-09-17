#!/usr/bin/env node

const fs = require("fs");
const { execSync } = require("child_process");

const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
const installed = JSON.parse(execSync("npm ls --json", { encoding: "utf8" }));

function fixVersions(deps) {
  if (!deps) return;
  Object.keys(deps).forEach((dep) => {
    if (installed.dependencies[dep] && installed.dependencies[dep].version) {
      deps[dep] = installed.dependencies[dep].version;
    }
  });
}

fixVersions(pkg.dependencies);
fixVersions(pkg.devDependencies);
fixVersions(pkg.peerDependencies);
fixVersions(pkg.optionalDependencies);

fs.writeFileSync("package.json", JSON.stringify(pkg, null, 2));
