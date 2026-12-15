# When bounded examples leave consequential uncertainty

Use a repository's formal tools when they can answer the open question. For
event ordering, an existing TLA+ model and TLC can check invariants and temporal
properties over a finite configuration. A queue that can stay busy forever
needs a progress property. A deadlock check will miss that cycle.

In scratch, keep the specification and configuration together. Model the
environment's actions as well as the application's. Express safety as an
`INVARIANT` and eventual outcomes as a `PROPERTY`. Justify fairness assumptions
from actual scheduling guarantees. Include a stuttering action for legitimate
end states. Keep deadlock checking enabled.

With a trusted local TLC distribution and Java, run from scratch, for example:

```text
java -cp <path-to-tla2tools.jar> tlc2.TLC -workers 1 -config Flow.cfg Flow.tla
```

Check the verdict, explored bounds and any counterexample, including loops.
Map steps back to code. A timeout, missing tool or unsupported property leaves
that claim open. Use narrower executable evidence where useful and name its
limits. For an unbounded guarantee, use a suitable proof tool only when the
claim and assumptions can be expressed faithfully. Verify the proof with the
project's pinned toolchain and disclose gaps or unproved assumptions.
