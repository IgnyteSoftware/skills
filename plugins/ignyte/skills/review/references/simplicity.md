# Simplicity

Ask one question of each new unit in the diff: what would be lost if this were
smaller? Apply the deletion test to every new layer, interface, option, and branch.
Compare against what the repo already has before judging what was written new; a
reimplemented helper is the most common finding.

A finding is a concrete smaller version: the diff, and the behaviour it keeps. Show
the caller count or the existing helper that makes it true. If you cannot write the
smaller version, there is no finding.

Judge code structure only. Visual, interaction, and wording choices, and patterns the
repo already uses, are not in scope. Error handling at a real boundary stays. A larger
shape the task explicitly asked for stays. Report complexity the change did not add
once, marked pre-existing.
