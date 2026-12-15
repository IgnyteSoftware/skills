import argparse
import json
import runpy
import sys
from collections import deque
from pathlib import Path


def explore(model, limit):
    if limit < 1:
        raise ValueError("limit must be positive")
    initial = model["initial"]
    steps, violation, terminal = model["steps"], model["violation"], model["terminal"]
    states = [initial]
    ids = {initial: 0}
    parents = {}
    queue = deque([0])
    edges = []
    while queue:
        index = queue.popleft()
        state = states[index]
        problem = violation(state)
        if problem is not None and (
            not isinstance(problem, str) or not problem.strip()
        ):
            raise ValueError("violation must return a nonempty string or None")
        if problem is None:
            start = len(edges)
            for action, target in steps(state):
                if not isinstance(action, str) or not action.strip():
                    raise ValueError("expected a nonempty action name")
                if target not in ids:
                    if len(states) >= limit:
                        raise ValueError(f"state limit reached ({limit})")
                    ids[target] = len(states)
                    parents[len(states)] = (index, action)
                    queue.append(len(states))
                    states.append(target)
                edges.append((index, action, ids[target]))
            if len(edges) > start:
                continue
            done = terminal(state)
            if not isinstance(done, bool):
                raise ValueError("terminal must return a boolean")
            if done:
                continue
            problem = "deadlock"
        path = []
        while index:
            previous, action = parents[index]
            path.append((previous, action, index))
            index = previous
        return states, len(edges), problem, path[::-1]
    return states, len(edges), None, edges


def quote(text):
    return "".join(c if c.isalnum() or c == " " else f"#{ord(c)};" for c in text)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("model", type=Path)
    parser.add_argument("--limit", type=int, default=10000)
    parser.add_argument("--chart", type=Path)
    args = parser.parse_args()
    try:
        sys.path.insert(0, str(args.model.resolve().parent))
        model = runpy.run_path(str(args.model))
        states, count, error, edges = explore(model, args.limit)
        label = model.get("label", str)
        result = {
            "status": "failed" if error else "passed",
            "states": len(states),
            "transitions": count,
        }
        if error:
            nodes = [0] + [b for _, _, b in edges]
            result.update(
                rule=error,
                actions=[action for _, action, _ in edges],
                path=[str(label(states[i])) for i in nodes],
            )
        else:
            nodes = range(len(states))
        if args.chart:
            lines = ["flowchart TD"]
            for i in nodes:
                lines.append(f'  s{i}["{quote(str(label(states[i])))}"]')
            for a, action, b in edges:
                lines.append(f'  s{a} -->|"{quote(action)}"| s{b}')
            if error:
                lines.append(f"  style s{nodes[-1]} stroke:#c33,stroke-width:3px")
            with args.chart.open("x", encoding="utf-8") as chart:
                chart.write("\n".join(lines) + "\n")
    except Exception as exc:
        print(
            json.dumps(
                {"status": "inconclusive", "reason": f"{type(exc).__name__}: {exc}"}
            )
        )
        raise SystemExit(2) from exc
    print(json.dumps(result))
    return 1 if error else 0


if __name__ == "__main__":
    sys.exit(main())
