---
name: design-review
description: Use when critiquing a screen or UI from screenshots.
---

# Design review

Review from screenshots, not code, in a fresh context rather than the one that built
the screen. Capture three sizes once fonts and data settle, including empty, loading,
error and longest-content states.

Judge against
`DESIGN.md` first. Then ask whether a new user can tell what matters and what to do next, whether it's consistent with the rest of the product, whether it looks like `../design/references/defaults.md`
rather than this product, and whether the basics hold: contrast, focus, motion,
smallest size.

Report the few findings a user would notice, each with the screenshot, the problem and
the fix, and say what's working so it doesn't get changed. Two rounds are usually
enough; a third tends to make it worse.
