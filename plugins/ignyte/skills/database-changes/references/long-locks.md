# Long locks

The live build keeps serving while a script runs, so long locks block users. Time
backfills and constraint checks against a copy of production. If one would lock a live
table for more than a few seconds:

- **Backfill:** keep it out of the startup migrations, because DbUp runs them in one
  transaction and holds every lock to the end. Give it its own script, with no
  enclosing transaction, committing small batches, and run it with `sqlcmd` after the
  release deploys. Its header says how to run it and which query proves it finished;
  the release that moves reads checks that query first and stops if rows remain.
- **Unique constraint or index:** SQL Server checks every row at once and can't defer
  it. Create it outside the startup migrations in a quiet period, with `ONLINE = ON`
  where the edition allows.
- **Check or foreign key constraint:** add it `WITH NOCHECK` so new and changed rows
  are checked straight away, then validate existing rows with
  `WITH CHECK CHECK CONSTRAINT` in a quiet period. Until then SQL Server doesn't trust
  it, and the header says so.
