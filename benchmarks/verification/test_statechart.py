import json
import os
import subprocess
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path

from dispatch import Dispatch
from scenarios import Booking, Confirmation, Winner

CHECKER = (
    Path(__file__).resolve().parents[2]
    / "plugins/ignyte/skills/verify/scripts/statechart.py"
)


class StatechartTests(unittest.TestCase):
    def setUp(self):
        base = Path("C:/temp/agents") if os.name == "nt" else Path(tempfile.gettempdir())
        root = base / f"{date.today()}-state-checks"
        root.mkdir(parents=True, exist_ok=True)
        self.temp = tempfile.TemporaryDirectory(dir=root)
        self.addCleanup(self.temp.cleanup)
        self.model = Path(self.temp.name) / "model.py"
        self.chart = self.model.with_suffix(".mmd")

    def run_model(self, source, code, *options):
        if isinstance(source, Path):
            model = source
        else:
            self.model.write_text(source, encoding="utf-8")
            model = self.model
        result = subprocess.run(
            [sys.executable, "-B", CHECKER, model, *options],
            capture_output=True,
            check=False,
            text=True,
            timeout=10,
        )
        self.assertEqual(result.returncode, code, result.stdout + result.stderr)
        report = json.loads(result.stdout)
        self.assertEqual(report["status"], ["passed", "failed", "inconclusive"][code])
        return report

    def adapter(self, scenario, fixed):
        return f"""
import sys
sys.path.insert(0, {str(Path(__file__).resolve().parent)!r})
from scenarios import {scenario.__name__}
model = {scenario.__name__}()
model.fixed = {fixed}
initial = model.initial
steps = model.steps
violation = model.violation
terminal = getattr(model, "terminal", lambda state: False)
"""

    def test_replay_shortest_failures_and_exhaust_fixed_versions(self):
        for scenario, rule, actions in [
            (Winner, "correction lost", ["B", "A"]),
            (Booking, "oversold", ["start 0", "start 1", "confirm 0", "confirm 1"]),
            (Confirmation, "duplicate mail", ["send", "restart", "send"]),
        ]:
            with self.subTest(scenario=scenario.__name__):
                failure = self.run_model(self.adapter(scenario, False), 1)
                self.assertEqual(failure["rule"], rule)
                self.assertEqual(failure["actions"], actions)
                for fixed in [False, True]:
                    app = scenario()
                    app.fixed = fixed
                    state = app.initial
                    for action in failure["actions"]:
                        self.assertIsNone(app.violation(state))
                        state = dict(app.steps(state))[action]
                    self.assertEqual(app.violation(state), None if fixed else rule)
                clean = self.run_model(self.adapter(scenario, True), 0)
                self.assertGreater(clean["transitions"], 0)

    def test_cycle_and_chart(self):
        source = self.adapter(Winner, True)
        report = self.run_model(source, 0, "--chart", self.chart)
        self.assertEqual((report["states"], report["transitions"]), (3, 6))
        self.assertEqual(self.chart.read_text().count("-->"), 6)
        self.run_model(source, 2, "--chart", self.chart)

    def test_dispatch_replay(self):
        model = Path(__file__).with_name("dispatch_model.py")
        failure = self.run_model(model, 1, "--chart", self.chart)
        self.assertEqual(
            failure["actions"], ["start", "timeout", "start", "ack A", "start", "ack A"]
        )
        app = Dispatch().start().timeout().start().acknowledge("A").start()
        self.assertEqual(app.active, "B")
        lost = app.acknowledge("A")
        self.assertEqual((lost.pending, lost.active, lost.delivered), ((), "", ("A",)))
        self.assertEqual(app.acknowledge("B").delivered, ("A", "B"))

    def test_budget_and_invalid_models(self):
        source = self.adapter(Winner, True)
        self.run_model(source, 2, "--limit", "2")
        self.run_model(source + "violation = lambda state: False", 2)
        self.run_model("initial = 0", 2)

    def test_deadlock_and_terminal(self):
        source = self.adapter(Booking, True) + "steps = lambda state: []\n"
        deadlock = self.run_model(source, 1, "--chart", self.chart)
        self.assertEqual(deadlock["rule"], "deadlock")
        self.assertEqual(deadlock["actions"], [])
        self.assertIn("style s0", self.chart.read_text())
        self.run_model(source + "terminal = lambda state: True", 0)
        self.run_model(source + "terminal = lambda state: 'no'", 2)

    @unittest.skipUnless(os.getenv("TLA2TOOLS"), "set TLA2TOOLS to a trusted TLC jar")
    def test_queue_progress(self):
        folder = Path(self.temp.name)
        spec = Path(__file__).with_name("QueueProgress.tla")
        config = spec.with_suffix(".cfg").read_text(encoding="utf-8")
        (folder / spec.name).write_bytes(spec.read_bytes())
        for newest, code in [("TRUE", 13), ("FALSE", 0)]:
            with self.subTest(newest=newest):
                (folder / "QueueProgress.cfg").write_text(
                    config.replace("NewestFirst = TRUE", f"NewestFirst = {newest}"),
                    encoding="utf-8",
                )
                result = subprocess.run(
                    [
                        "java",
                        "-cp",
                        Path(os.environ["TLA2TOOLS"]).resolve(),
                        "tlc2.TLC",
                        "-workers",
                        "1",
                        "-cleanup",
                        "QueueProgress",
                    ],
                    cwd=folder,
                    capture_output=True,
                    check=False,
                    text=True,
                    timeout=60,
                )
                self.assertEqual(result.returncode, code, result.stdout + result.stderr)
                if code:
                    self.assertIn("Back to state", result.stdout)


if __name__ == "__main__":
    unittest.main()
