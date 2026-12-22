#!/usr/bin/env node
// Writes a SHA-256 manifest of every git-tracked file, for publishing with a
// release so anyone can prove the source they hold is the source that shipped.
//
//   node scripts/source-manifest.js --output airhop-v1.0.0-sources.sha256
//                                   [--tag v1.0.0]
//
// The output is `sha256sum` format, which ignores comment lines, so the file
// carries its own instructions. They cover added files too: `sha256sum -c`
// checks only what the manifest lists, while a build compiles whatever is there.

const { createHash } = require("crypto");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i];
    if (!key.startsWith("--")) {
      console.error(`::error::Unexpected argument: ${key}`);
      process.exit(1);
    }
    args[key.slice(2)] = argv[i + 1];
  }
  return args;
}

function git(...args) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  }).trim();
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.output) {
    console.error("::error::Missing --output");
    process.exit(1);
  }

  const tag = args.tag ?? git("describe", "--tags", "--always");
  const commit = git("rev-parse", "HEAD");

  const files = git("ls-files", "-z")
    .split("\0")
    .filter((f) => f.length > 0)
    .map((f) => f.split(path.sep).join("/"))
    .sort();

  const lines = [
    `# Airhop source manifest`,
    `# tag:    ${tag}`,
    `# commit: ${commit}`,
    `# files:  ${files.length}`,
    `#`,
    `# Run these from the root of the source. Every file must report OK:`,
    `#   sha256sum -c ${path.basename(args.output)}`,
    `#`,
    `# An added file passes that check and still changes the build, so nothing`,
    `# but this file may be extra. In a git clone:`,
    `#   git status --porcelain`,
    `# In a tarball:`,
    `#   diff <(find . -type f | sed 's|^\\./||' | sort) \\`,
    `#        <(grep -v '^#' ${path.basename(args.output)} | cut -c67- | sort)`,
    `#`,
  ];

  for (const file of files) {
    const hash = createHash("sha256")
      .update(fs.readFileSync(file))
      .digest("hex");
    // sha256sum's own line format: hash, two spaces, path.
    lines.push(`${hash}  ${file}`);
  }

  fs.writeFileSync(args.output, lines.join("\n") + "\n");
  console.log(`Wrote ${files.length} file hashes to ${args.output}.`);
}

main();
