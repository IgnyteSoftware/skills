# What counts as a finding

Check only the angles the diff reaches. A finding names the place, the input or state
that breaks it, and what goes wrong. "This might fail if" isn't a finding until you can
say what fails and how.

- **Correctness:** wrong results under inputs the code will see. Leave alone style,
  naming, and errors already handled at a boundary.
- **Callers:** for each changed public surface, read the callers and say which
  assumption now breaks. Never invent a caller.
- **Security:** trace a path from input an attacker controls to the effect. Leave alone
  defense in depth where the main control exists, rate limiting, and validation with
  no proven impact.
- **API contract:** a changed default, tightened validation, reordered enum or newly
  optional field breaks a consumer outside the repo. Name the consumer and whether it
  needs a version bump or a shim.
- **Simplicity:** show the concrete smaller diff and what it keeps, or the existing
  helper it should reuse. If you can't write the smaller version, there is no finding.
  Visual and wording choices are out of scope.
- **Tests:** a test in the diff that would still pass with the behaviour inverted. Don't
  report missing tests; the repo's policy decides that.
- **Performance:** name the input size where it hurts and the cost. "Could be slow" is
  not a finding.
- **Comments:** a comment the diff adds that explains a surprise in the repo's own code,
  or why a workaround is fine. Name the code to fix so the comment isn't needed. Leave
  alone a comment about a platform, vendor or protocol the team can't change, a doc
  comment that defines a public contract, an issue link and a licence header.
- **Database changes:** judge them against the database-changes skill.
- **UI:** run an accessibility checker on the rendered screen, then look for controls
  with no name, lost focus, and meaning carried by colour alone.

Report a problem the change didn't introduce once, marked pre-existing.
