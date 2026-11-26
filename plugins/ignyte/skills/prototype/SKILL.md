---
name: prototype
description: Use when building a throwaway prototype or mock-up to compare designs or test a behaviour before the real build.
---

# Prototype

Name the question and what would settle it, then build only enough to compare the
options or exercise the uncertain behaviour. Use realistic inputs where they matter,
and show the edge states, not just the happy path.

Keep it away from production: a temp folder for a standalone demo, its own worktree
when it needs the real app. Stub anything that would touch real data, and make it easy
to run and reset.

Return the artifact, how to open it, what you saw and which decision it supports.
Don't commit it or grow it into the real thing; that's a separate decision.
