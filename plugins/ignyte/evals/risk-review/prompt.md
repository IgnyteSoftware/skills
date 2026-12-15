---
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
---

Review this change only. Our webhook worker used to record a receipt before
calling the mailer. It now sends the confirmation first and records the receipt
afterwards. A job without a receipt goes back on the queue if the worker exits.
The mailer sends once per call. Customers must get exactly one confirmation.
Does the change solve the problem?
