const { rmSync } = require("node:fs");

// Webpack's multi-compiler writes dist and dist/modern from separate configs.
// Giving each config output.clean would let them delete one another. Remove
// the generated trees once, before the build, so a renamed entry cannot be
// packed by the dist/modern globs.
for (const directory of ["dist", "types"])
  rmSync(directory, { recursive: true, force: true });
