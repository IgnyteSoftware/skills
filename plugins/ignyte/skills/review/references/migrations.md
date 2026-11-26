# Migrations

Runs when the diff adds or changes a schema migration, a data backfill, or a
serialized format. A production migration is a sequence, not a statement.

Check the lock each statement takes and how long it holds it against the table's
size; a column add with a default or a new index on a large table can block writes.
Check that code deployed before and after the migration both work against the schema
in between, which usually means expand first, migrate data, then contract in a later
change. Check the backfill is batched and resumable, that the rollback path exists
and was stated, and that any new constraint is validated separately from being added.

A finding names the statement, the lock or ordering problem, and the window in which
it bites. Leave alone: naming, and migrations in the history the diff does not touch.
