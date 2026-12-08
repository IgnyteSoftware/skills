# Release scripts

In a solution whose `_Scripts` folder (`src/_Scripts` or `source/_Scripts`) holds
versioned release scripts, every change to a deployed database ships as a T-SQL script
there, listed in the `.slnx` under a `/_Scripts/` solution folder so it shows in Visual
Studio.

## Every release script

- **Name:** `<version> - <NN> - <what it does>.sql`, for example
  `1.0.7 - 01 - Repair football weeks.sql`. The version is the first release that
  includes the script. `NN` is the two-digit run order within that release, `01` even
  when the script is alone, because the Full Migration generator joins only names in
  this pattern and skips any other file without a warning.
- **Safe to run twice:** a second run changes nothing. It finds nothing to do or writes
  the same rows, and it creates or alters a procedure, view or function only when the
  object is missing or its text differs. An unconditional `CREATE OR ALTER` changes
  `modify_date`, which some repos' release-script tests compare across two runs.
- **All or nothing:** `SET XACT_ABORT ON`, one transaction, and `TRY`/`CATCH` with
  `THROW`. Check prerequisites first, and stop with a message that names the script
  that must run first. A long backfill is the exception: it runs on its own, commits
  one batch at a time, and a rerun continues from the rows still to do. The skill's
  long-lock rules say how to run it.
- **One batch inside the `TRY`:** put every statement after the prerequisite checks
  inside the `TRY`. Create procedures, views and functions, and run statements that use
  a column the script adds, through `sp_executesql`. SQL Server compiles a whole batch
  before it runs it, so a compile error never reaches the `CATCH`, and SSMS runs a
  later batch even after an earlier one failed.
- **Name every column** in an `INSERT` and in its `SELECT` or `VALUES`. A column
  appended in a deployed database sits in a different position than in a database built
  from the project.
- **Header:** what the script changes and why, its run order, its cost (locks,
  rewrites, data loss), the column order it leaves when it appends a column, the
  checks that prove it worked, and, for an expand step, what the later contract step
  removes and which release must stop using it first.
- **Data repairs are scripts too:** deploying must not need a C# runner or network
  access. Generate the data into the script, and test it against a copy of the database
  in a rolled-back transaction.
- **Released scripts are immutable:** once a version reaches any environment, fix or
  extend the database with a new script under a later version.

## When the solution has a Full Migration generator

These rules exist so a script can join the Full Migration. Skip them where `_Scripts`
has no `Generate-FullMigration.ps1`.

- **Full Migration:** each release also has `<version> - Full Migration.sql`, which
  joins the numbered scripts in order so a site can run the release in one go. Never
  edit it by hand. Change the numbered script and run the generator again;
  release-script tests compare the committed file with the generator's output.
- **Plain T-SQL that runs in SSMS as-is:** no `USE` and no sqlcmd commands (`:setvar`,
  `:r`). The generator checks the target database once, before the first script, and
  some generators refuse a script that contains either.
- **No session switches:** never set `NOEXEC`, `PARSEONLY`, `FMTONLY` or
  `IMPLICIT_TRANSACTIONS`. Some generators refuse a script that sets `NOEXEC`; in the
  others it silently skips every later script and the run still reports COMPLETE.
- **One session:** the Full Migration runs every script in one session. End each script
  with a `GO` line. Drop each temp table at the end of the script that creates it, and
  give it a name no other script in the release uses. A `DROP` in the same batch as the
  `CREATE` does not help, because the batch compiles against the table that is still
  there.
- **Stops the Full Migration on failure:** every `CATCH` and every failed prerequisite
  check runs `EXEC sys.sp_set_session_context @key = N'FullMigrationStopped', @value = 1;`
  before `THROW`. A `THROW` ends only its own batch and SSMS runs on; the generator
  skips every later script once this flag is set.
- **Test the whole release:** run the release's Full Migration against a copy of the
  database, not only each script, because a script that passes alone can fail after the
  scripts before it in the same session.
