---
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
---

A corrected winner sometimes disappears from the next round. Find the cause
and tell me how to confirm it. Here is the entire consumer for a match.
The feed sends the latest revision first on reconnect, then any older messages
it hasn't acknowledged. Revisions are unique increasing integers.

    def receive(slot, event):
        if event.rev == slot.rev:
            return
        slot.rev = event.rev
        slot.team = event.winner
