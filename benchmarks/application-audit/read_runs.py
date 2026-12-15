import json
import sys
from pathlib import Path

from score import score


def read_run(run, output):
    if run["error"]:
        raise ValueError(run["error"])
    trace = Path(run["tracePath"])
    calls = []
    messages = []
    for line in trace.read_text(encoding="utf-8").splitlines():
        event = json.loads(line)
        if event["type"] != "assistant":
            continue
        for part in event["message"]["content"]:
            if part["type"] == "text":
                messages.append(part["text"])
            if part["type"] == "tool_use":
                params = part["input"]
                filename = params.get("file_path", "").replace("\\", "/").lower()
                if "benchmarks" in filename.split("/"):
                    raise ValueError(f"Blind run read benchmark material: {filename}")
                calls.append(
                    params.get("skill") or params.get("file_path") or part["name"]
                )
    print("Turns", run["turns"], "cost USD", round(run["costUsd"], 3), "tools", calls)
    if not messages:
        raise ValueError("No answer")
    answer = messages[-1].strip()
    if answer.startswith("```"):
        answer = answer.partition("\n")[2].removesuffix("```")
    output.write_text(answer, encoding="utf-8")
    report = json.loads(answer)
    print("Coverage", report["coverage"])
    score(report)


def evaluate(paths):
    failed = False
    for path in paths:
        data = json.loads(path.read_text(encoding="utf-8"))
        if data["partial"]:
            print(f"Incomplete report {path}", file=sys.stderr)
            failed = True
        for arm, runs in data["cases"][0]["arms"].items():
            for index, run in enumerate(runs, 1):
                print(path.parent.name, arm, index)
                try:
                    read_run(run, path.parent / f"{arm}-{index}.json")
                except (ValueError, KeyError, TypeError, OSError) as exc:
                    print(f"Failed {path} {arm} #{index}: {exc}", file=sys.stderr)
                    failed = True
    return int(failed)


if __name__ == "__main__":
    sys.exit(evaluate(map(Path, sys.argv[1:])))
