---
name: database-changes
description: Use when changing SQL Server tables or writing migrations, backfills, data fixes, or release scripts.
---

# Database changes

The repo's own conventions win: how it deploys schema, where release scripts live and
how they're named, its audit columns, and any T-SQL rules. Find them in AGENTS.md, a
README (including one in `_Scripts`), or the existing scripts and tables.

Every schema change must work with the previous release, whatever the conventions say.
Blue/green runs the old and new builds against one database, and a rollback runs the
old build against the new schema. Make breaking changes in steps: add the new table or
column, backfill it and keep old and new in sync, including rows the old build writes;
move reads in a later release; drop the old one only when neither the live build nor
the rollback target uses it. So in a single release, never:

- rename or drop a table, column, procedure, view or function the previous release
  uses, or change a procedure's or function's parameters or result columns;
- change a column's type, length or precision in place, or make it `NOT NULL`;
- add a `NOT NULL` column without a default, or a unique, check or foreign key
  constraint that the previous release's writes would break.

The live build keeps serving while a script runs. When a backfill or constraint check
would lock a live table for more than a few seconds, timed against a copy of
production, read [long locks](references/long-locks.md) first.

Order table columns as primary key, foreign keys, data columns, then the audit columns
`CreatedTimestamp`, `CreatedBy`, `LastModifiedTimestamp`, `LastModifiedBy` and
`Source`. New columns go above the audit columns in the definition, even though `ALTER
TABLE ADD` appends them on existing databases. The data layer uses column names, so
don't rebuild a big table just to fix the order. A schema compare will want to rebuild
it (copy, drop, rename), so read generated deployment scripts before they run and
treat a rebuild as a decision.

Read [release scripts](references/release-scripts.md) before writing or changing one;
it covers naming, the Full Migration, safe reruns and the header.

Report the script's name, the cost its header states, and which checks ran against a
copy of the database.
