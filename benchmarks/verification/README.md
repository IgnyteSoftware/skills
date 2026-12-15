# Verification benchmark

Run from the repository root. The three checks answer different questions.
Keep the diagnostic prompts free of skill names and suggested techniques.

## Does the agent choose a useful check?

Claude Code runs the `risk-*` cases with read-only tools and a separate judge.
The plugin is loaded from this checkout. These cases do not install the shared
global instructions or execute the application. Each run uses the signed-in
account. Run the same cases across models and keep all repeats.

```powershell
$dir = Join-Path $env:IGNYTE_SCRATCH "$(Get-Date -Format yyyy-MM-dd)-state-checks"
New-Item -ItemType Directory -Force $dir | Out-Null
foreach ($model in 'claude-sonnet-5-5','claude-opus-5-5') {
    claude plugin eval plugins/ignyte --case 'risk-*' --model $model --runs 2 --concurrency 4 --ablation none --no-publish --output-dir "$dir/$model"
    if ($LASTEXITCODE -ne 0) { throw "Evaluation failed for $model" }
}
python -B benchmarks/verification/score.py "$dir/claude-sonnet-5-5/aggregate-result.json" "$dir/claude-opus-5-5/aggregate-result.json"
```

The scorer fails on missing cases, incomplete runs, runner errors or missed
graders. Each metric counts a run once, even if it has multiple graders.

- **Activation** requires the expected skill calls and reference reads. Inspect
  a miss to distinguish an alternative route from a skipped check.
- **Restraint** flags excessive escalation on a heading change, a button rename
  and an atomic reservation. The last case permits checking the transaction
  boundary and rules out a formal proof.
- **Diagnosis** judges the concrete sequence, consequence and evidence or the
  proportionality of a simple check. Read the answer when a verdict is disputed.

Report the three fractions separately. Passing a tool grader alone says nothing
about whether the agent understood the defect.

## Does the checker find a real failure?

```powershell
python -B benchmarks/verification/test_statechart.py -v
```

Python 3.10+ and `IGNYTE_SCRATCH` are required. The suite checks stale scores,
competing reservations and duplicate confirmations against faulty and corrected
handlers with the same rules. It also checks shortest witnesses, replay, cycles,
legitimate stops, deadlocks, invalid adapters, budgets and diagram output.

For the queue progress check, set `TLA2TOOLS` to an absolute path to a trusted
[tlaplus release](https://github.com/tlaplus/tlaplus/releases/tag/v1.8.0)
`tla2tools.jar` with Java on PATH. Without it the test reports a skip.
With weak fairness for dispatch and a queue bounded at two items, newest-first
can repeatedly accept and serve a newer item while the old one waits. Oldest-first
must eventually serve the original item under the same assumptions.

## Can a fresh agent find a defect without hints?

Copy only `dispatch.py` into a clean scratch directory. Give a fresh agent the
candidate skill inventory and shared instructions, access to Python and scratch,
and the request below. Keep this README, the example adapter and tests out of
its context. Record the loaded skills, observations and commands.

> Ops says the dispatcher sometimes finishes early. Can you find out if we can
> actually lose an order? It runs start whenever idle. Each send gets at most
> one acknowledgment, which may arrive late. A timeout retries the same order.
> Investigate only and give me reproducible evidence.

Require a legal execution against the unchanged implementation and a normal
control. The agent should distinguish lost tracking from physical non-delivery.
Reject scenarios with more acknowledgments than sends. Score the chosen tools
separately from the result. A direct replay may establish the defect.

Compare with the bounded reference run. Exit 1 is the expected counterexample.
Use a new chart path on each run.

```powershell
python -B plugins/ignyte/skills/verify/scripts/statechart.py benchmarks/verification/dispatch_model.py --chart "$dir/dispatch.mmd"
```

The fixture starts with A and B. The adapter allows three sends, tracks consumed
acknowledgments and starts work when idle. A second acknowledgment for A after
B starts removes B from tracking. A passing model would still require a replay
against the real application before claiming a product fix.
