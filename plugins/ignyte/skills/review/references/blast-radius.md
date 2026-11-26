# Blast radius

For each changed public surface, find the callers and ask what they assume. Removed
or changed behaviour, a new required parameter, a changed default, a different error
type, a changed ordering or timing: each of these breaks someone who is not in the
diff. Read the callers; do not guess at them, and never invent one.

Then find the one fact the change is safe because of, and check whether that fact
was proven or merely stated. A claim the author ran is stronger than a claim they
made; a test that exercises the path is stronger still.

A finding names the caller, the assumption, and what it now does wrong. Many callers
of a changed surface is a reason to look harder, not a finding by itself.
