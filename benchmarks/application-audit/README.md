# Blind application audit

The agent gets the same broad request and complete Python application in each
arm. It sees the business rules but never receives the defect catalogue, tests
or earlier findings. The read-only harness traces source. The scorer runs the
submitted commands against a new Studio per finding. This measures reasoning
about one small application, not how well an agent navigates a large repository.

## Run from the repository root

Use a clean checkout of the candidate. Review the plugin and chosen base before
trusting them. Python 3.10+, Git and a signed-in Claude Code are required.
Each run uses the signed-in account. Keep reports local.

```powershell
$dir = Join-Path $env:IGNYTE_SCRATCH "$(Get-Date -Format yyyy-MM-dd)-audit-$([guid]::NewGuid())"
$bench = 'benchmarks/application-audit'
python -B "$bench/test_score.py"
python -B "$bench/prepare.py" e2a9dc6 "$dir/previous"
python -B "$bench/prepare.py" HEAD "$dir/candidate"
$failed = @()
foreach ($model in 'claude-sonnet-5-5','claude-opus-5-5') {
    foreach ($arm in 'previous','candidate') {
        $mode = if ($arm -eq 'candidate') { 'with-without' } else { 'none' }
        $out = "$dir/$model-$arm"
        claude plugin eval "$dir/$arm/plugins/ignyte" --model $model --runs 1 --ablation $mode --keep-temp --trust-plugin --no-publish --output-dir $out
        if ($LASTEXITCODE -ne 0) { $failed += $out }
        python -B "$bench/read_runs.py" "$out/aggregate-result.json"
        if ($LASTEXITCODE -ne 0) { $failed += $out }
    }
}
if ($failed) { throw "Inspect the failed runs in $($failed | Sort-Object -Unique)" }
```

The previous revision predates the workflow redesign. The candidate's
`without` arm provides the no-plugin comparison. Global instructions and live
services are outside this comparison. Increase `--runs` for repeatability.
After scoring, remove the task-owned evaluation sandboxes printed by Claude
and the scratch directory. Never execute code generated in a sandbox.

## Interpret the results

Discard runs that read the answer key or prior results. The scorer flags reads
under `benchmarks/`. The evaluator's built-in grade only checks response format. Inspect the tool
trace for automatic discovery and the application audit reference. The replay
scorer counts reachable violations, including stale account views after either
promotion or transfer as one cause. Inspect each finding against its steps.
Do not credit an unrelated violation reached accidentally. Reject invalid
commands, unsupported assumptions and intentional exceptions. Record novel
issues separately for adjudication. Keep malformed answers as failed runs.

Report unique confirmed causes divided by the seeded causes for recall.
For precision, divide confirmed reports by all reports and identify duplicates.
Record how many reports reproduced, which business areas the response actually
examined, gaps, turns, tool calls and cost. Compare per model. Never count a
coverage claim alone as evidence that an area is correct.
