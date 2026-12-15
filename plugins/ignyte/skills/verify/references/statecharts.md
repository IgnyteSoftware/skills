# Check the paths that matter

Define a rule from the user's intended outcome independently of the implementation.
For example, a delayed response must never replace a newer saved choice. Try the
shortest plausible failure against the real handler in isolation. If that settles
the question, report the evidence.

When combinations matter, model the smallest system that can violate the rule.
Reuse a project's existing checker where possible. Otherwise use the finite
checker below for safety and deadlocks. For eventual progress, fairness or
properties outside a finite bound, see [formal verification](formal-verification.md).

## Finite models

Write a trusted Python adapter in scratch. Prefer calling a pure production
function directly. Otherwise copy the relevant semantics, including observable
gaps between reads and writes. Preserve distinctions that can change a future
decision, even if two screens look identical. Bound actors, values and retries
explicitly. Avoid unbounded timestamps or logs in the state.

- `initial` is one immutable, hashable state. Represent multiple starts as
  alternatives from a common starting state.
- `steps(state)` yields finite `(action, next_state)` pairs in a stable order.
  Use short replayable action names. Keep all enabled alternatives.
- `violation(state)` returns a nonempty explanation of a broken rule or `None`.
  Include any history needed by the rule in the state.
- `terminal(state)` identifies legitimate stops. Other states with no successor
  are deadlocks. Optional `label(state)` provides a short diagram label.

Run with Python 3.10+ using the script relative to this skill. The adapter runs
as local code. Inspect it first and keep credentials and external effects out.

```text
python -B scripts/statechart.py <scratch>/model.py --chart <scratch>/paths.mmd
```

The JSON result reports distinct states and transitions examined. Exit 0 means
the reachable graph was exhausted within the model. Exit 1 gives a shortest
failure path and a Mermaid chart of that path. Exit 2 is inconclusive, including
the state budget (`--limit`, default 10000) or a broken adapter. A passing chart
shows the graph. Use a new output path and omit `--chart` for large graphs.

Check that a known bad ordering fails and an allowed one succeeds. Replay a
counterexample against the implementation with the same starting facts and
confirm the visible and stored outcomes. If they disagree, correct the model
or report the gap. Rerun after the fix without weakening the rule. Report the
scope, exclusions, actual coverage and replay evidence separately. A model
alone cannot establish what the deployed application does.
