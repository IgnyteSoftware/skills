# Classify each revision

Use the complete target diff, including both names of renames, deleted paths,
new files and changes to behavior outside the touched files. Apply the highest
matching level to the whole change. Paths below use repository-relative,
case-insensitive globs. A double star spans zero or more directories.

| Level | Minimum scope | Independent review |
| --- | --- | --- |
| minimal | Only prose, formatting or generated output with no runtime or policy change | One focused review |
| standard | Other features, UI, API and bug fixes | One full review with runtime evidence |
| elevated | **/Migrations/**, **/*.sql, **/Permissions/**, .github/workflows/**, CI, data writes, access policy, concurrent writers or uncertain impact | One full review tracing affected paths, rollback and failure cases |
| critical | **/Authentication/**, **/Payments/**, **/Payroll/**, authentication, financial calculations, destructive migrations or irreversible loss | Two independent reviewer models in separate fresh contexts, at least one outside the author family. Verify relevant failure and recovery paths. |

Read the target branch's root REVIEW.md before applying the proposed changes.
Honor stricter local rules and reviewer requirements. Repositories can add
lines like these under a Review risk heading, one level and glob per line:

```text
elevated src/Imports/**
critical **/Settlement*.cs
```

Apply proposed increases immediately. Never let a PR relax its own review.
Record the matched rule and affected behavior in the handoff. A reviewer may
raise risk. Resolve disagreements at the higher level unless the developer
explicitly approves a lower level with a reason. Preserve required human
approvals. A named loop counts toward the required models. If required
coverage is unavailable, report the gap before publishing. The default
single-family fallback applies only below critical risk.
