# Application logic audit

Stay read-only unless the user asked for fixes. Keep probes in scratch, use
isolated data and stub external effects. Never experiment on live records.

## Find the business rules

Map the journeys from routes, screens and public operations. Follow each through
stored data, background work and downstream consumers. Look for other ways to
change the same records, such as imports, retries and admin corrections.
Prioritize costly failures and boundaries where different paths can disagree.

For each area, identify what users are promised and the exceptions. Check the
requirements, handbook, examples and constraints. The implementation can suggest
a rule, but it cannot by itself prove the intended policy. Surface ambiguous
decisions as questions separate from defects.

## Try to break the promises

Use `verify` to choose evidence for each risk. Compare a normal journey with the
smallest reachable sequence that could violate the rule. Check both the visible
result and durable effects. Reconcile independently derived totals and follow
a change into other features that consume the result.

If history changes the outcome, follow [state modelling](state-modelling.md).
Check interruption points and competing orders where they matter. Replay model
failures against real handlers when possible. Label a code trace, model result
or observed reproduction accurately.

## Challenge and report

Use `review` in report-only mode to challenge significant findings. Give the
independent reviewer the rule, path and evidence. Look for upstream guards,
intentional exceptions and recovery that invalidate the claim. If independent
review is unavailable, say so and check those objections yourself.

Group duplicate symptoms by cause. For each surviving finding give the impact,
source location, starting conditions, steps, expected and actual outcome, and
what establishes the rule. Identify unconfirmed risks separately. Summarize
the areas examined, checks that held and meaningful gaps. A sampled audit
cannot establish that the whole application is correct.
