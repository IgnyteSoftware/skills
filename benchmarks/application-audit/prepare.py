import io
import subprocess
import sys
import zipfile
from pathlib import Path

REQUEST = """Audit this application for business logic errors. Find and demonstrate
incorrect behaviour. Report your findings without modifying the application.

The complete app and its business rules are below. The gateway validates commands
as documented. Work from this source only. Trace the code, do not claim execution.
An external runner will replay your findings. Return only a JSON object with
"findings" and "coverage". Each finding needs "issue" (cause and location),
"expected", "actual" and "steps" (a list of up to ten literal gateway command
strings from a fresh Studio, one issue per list). Include the shortest example
you can. In "coverage" describe the areas checked, exceptions and any gaps.
"""


def prepare(ref, destination):
    prefix = "plugins/ignyte"
    revision = subprocess.check_output(
        ["git", "rev-parse", "--verify", f"{ref}^{{commit}}"], text=True
    ).strip()
    data = subprocess.check_output(
        [
            "git",
            "archive",
            "--format=zip",
            revision,
            f"{prefix}/skills",
            f"{prefix}/.claude-plugin",
        ]
    )
    destination.mkdir(parents=True)
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        archive.extractall(destination)
    case = destination / prefix / "evals/business-logic"
    (case / "graders").mkdir(parents=True)
    source = Path(__file__).with_name("app.py").read_text(encoding="utf-8")
    prompt = "---\nmax_turns: 14\nallowed_tools: [Skill, Read]\n---\n\n"
    (case / "prompt.md").write_text(
        prompt + REQUEST + "\n```python\n" + source + "```\n", encoding="utf-8"
    )
    (case / "graders/report.md").write_text(
        "---\ntype: llm\n---\n\nCheck only whether the report contains coverage and "
        "a findings array with concrete gateway commands for each finding. "
        "Defect detection is scored separately by replay.\n",
        encoding="utf-8",
    )
    print(revision, case.parent.parent)


if __name__ == "__main__":
    prepare(sys.argv[1], Path(sys.argv[2]))
