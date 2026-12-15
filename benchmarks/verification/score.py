import json
import sys
from pathlib import Path

CASES = Path(__file__).resolve().parents[2] / "plugins/ignyte/evals"


def score(path):
    report = json.loads(path.read_text(encoding="utf-8"))
    expected = {p.name for p in CASES.glob("risk-*") if p.is_dir()}
    cases = {c["name"]: c for c in report["cases"] if c["name"] in expected}
    if report["partial"] or set(cases) != expected or not cases:
        raise ValueError(f"Incomplete report {path}, missing {expected - cases.keys()}")
    print(path, report["suite"]["modelOverride"])
    totals = {}
    failures = 0
    for name, case in cases.items():
        runs = case["arms"]["with"]
        if not runs:
            raise ValueError(f"No plugin runs for {name}")
        groups = {}
        for grader in case["graders"]:
            if grader["type"] == "llm":
                group = "diagnosis"
            elif grader["config"].get("max") == 0:
                group = "restraint"
            else:
                group = "activation"
            groups.setdefault(group, set()).add(grader["name"])
        for index, run in enumerate(runs, 1):
            passed = {g["name"] for g in run["graders"] if g["scored"] and g["passed"]}
            missed = set()
            for group, required in groups.items():
                success, count = totals.get(group, (0, 0))
                totals[group] = (
                    success + int(not run["error"] and required <= passed),
                    count + 1,
                )
                missed.update(required - passed)
            if missed or run["error"]:
                print(f"  {name} #{index}", run["error"] or sorted(missed))
                failures += 1
    for group, (success, count) in sorted(totals.items()):
        print(f"  {group}: {success}/{count}")
    return failures


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("Pass one or more aggregate-result.json paths")
    sys.exit(int(sum(score(Path(arg)) for arg in sys.argv[1:]) > 0))
