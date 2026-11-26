---
name: diagnose
description: Use when a bug, failure, crash, or slowdown needs its root cause found.
---

# Diagnose

Reproduce the symptom first, where it happens, with the smallest signal that shows it:
a failing test, a command, a request, a log line, a timing. For a slowdown, record the
baseline and the workload before you change anything.

Test one explanation at a time against that signal. If you can't reproduce it, narrow
it from the code and logs, say how sure you are, and ask only for the access or
evidence you need. A theory that fits isn't the cause until the signal confirms it.
When it only fails after a restart, suspect saved state first, such as config, caches
and lock files. If two fixes have failed on the same assumption, test the assumption
before writing a third.

If you were asked only why, report the cause and stop. If you were asked to fix it,
fix it where it first went wrong, not where it showed up. A guard, retry or caught error
is a fix only if the state it handles is legitimate; otherwise find what produced that
state. Look for the same fault elsewhere. Make the smallest fix and rerun the original
scenario. Don't call it fixed until you've seen the symptom gone; if
you can't check, say what the user should check. Remove any logging you added. A
bigger redesign is a separate decision.

Report the cause, the fix or what's still unknown, and the before and after evidence.
