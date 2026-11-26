# API contract

Runs when the diff changes a surface someone outside the repo depends on: an HTTP
API, a published library, a CLI, a config or environment variable, a stored data
shape, or an emitted event.

Diff the surface mechanically where a tool exists: oasdiff for OpenAPI, the
language's semver checker for libraries, a schema diff for data. Then read for what
tools miss: a changed default, a tightened validation, a reordered enum, a renamed
error, a field that was always present and is now optional. Observable behaviour is
the contract whether or not it was documented.

A finding names the surface, the consumer that breaks, and whether the change needs
a version bump, a deprecation period, or a compatibility shim. List what was not
checked. This angle has near-zero false positives, so report every real break.
