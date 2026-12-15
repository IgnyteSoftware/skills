---
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
---

How would you verify that every waiting order eventually gets dispatched?
The worker always serves the newest order first. New orders can arrive while
it runs. We see no crashes, the queue never exceeds two items and the worker
keeps making progress. Is that enough to guarantee every order gets served?
