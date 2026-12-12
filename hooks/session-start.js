// SessionStart hook for startup-growth.
// Prints a short summary of the founder's growth files from the current project,
// so Claude starts the session with the current targets and running experiments.
// Reads only; writes nothing. Fails silently if the files do not exist.

const fs = require("fs");
const path = require("path");

const dir = path.join(process.cwd(), "growth");

function head(file, lines) {
  try {
    return fs
      .readFileSync(path.join(dir, file), "utf8")
      .split(/\r?\n/)
      .slice(0, lines)
      .join("\n");
  } catch (_) {
    return null;
  }
}

const profile = head("profile.md", 40);
const experiments = head("experiments.md", 60);

if (!profile && !experiments) {
  // No growth workspace in this project; say nothing.
  process.exit(0);
}

const parts = ["## Startup growth context (from growth/ in this project)"];
if (profile) parts.push("### Founder profile\n" + profile);
if (experiments) parts.push("### Experiments (recent)\n" + experiments);
parts.push("Use the startup-growth skills to update these files. Do not overwrite entries; append.");

process.stdout.write(parts.join("\n\n") + "\n");
