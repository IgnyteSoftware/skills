# Dependencies

Runs when a lockfile, package manifest, or build dependency changes.

For each added or upgraded package, check with a tool rather than from memory: known
vulnerabilities, install scripts, maintainer and publish history, and whether the
version range can float to something unreviewed. Check that a new dependency is
pulling its weight against what the platform or the repo already provides.

A finding names the package, the version, and the evidence the tool returned. Leave
alone: version bumps within an already-pinned range that a tool reports clean.
