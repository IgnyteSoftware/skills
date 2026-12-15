# What can happen next?

Start at the decision that changes the user's outcome. State what must stay
true in their language, including any exception the product actually allows.
Look for the smallest history that could contradict it.

Trace the real entry points and stored values. For each relevant action, note
what permits it, what becomes visible and what is durable. Include background
workers and old clients when they can act on the same data. Split operations
at points where another actor can intervene or a process can stop. Keep an
operation together when a transaction or other guarantee really makes it atomic.

Draw the useful branches with user-facing labels when that makes a decision
clearer. For example, a corrected score can replace a participant before the
next match starts. After kickoff the policy may require a different outcome.
Find the policy before treating either transition as wrong.

An ordinary branch can be checked with a direct example. If independent events
can combine in ways that are hard to see, give `verify` the starting facts,
actions, rule and uncertain assumptions. Keep the investigation read-only when
requested. Use scratch for models and leave live data alone.
