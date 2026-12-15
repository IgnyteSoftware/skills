import io
import json
import unittest
from contextlib import redirect_stderr
from pathlib import Path
from unittest.mock import patch

from read_runs import evaluate
from score import EXAMPLES, replay


class ReplayTests(unittest.TestCase):
    def test_failed_answer_does_not_skip_later_arms(self):
        data = {"partial": False, "cases": [{"arms": {"with": [{}], "without": [{}]}}]}
        with (
            patch.object(Path, "read_text", return_value=json.dumps(data)),
            patch(
                "read_runs.read_run", side_effect=[ValueError("bad JSON"), None]
            ) as read,
            redirect_stderr(io.StringIO()),
        ):
            self.assertEqual(evaluate([Path("report.json")]), 1)
            self.assertEqual(read.call_count, 2)

    def test_seed_isolation(self):
        for name, steps in EXAMPLES.items():
            with self.subTest(name=name):
                self.assertEqual(replay(steps), {name})

    def test_exceptions_and_ordinary_paths(self):
        for steps in [
            ["book X A", "book X B", "invite X C", "leave X C"],
            ["book X A", "book Y A", "account A"],
            ["grant P 1 A 1", "grant P 1 A 1"],
            ["book X A", "move X A B", "leave X B"],
            ["book X A", "book X B", "book X C", "leave X A", "account C"],
        ]:
            self.assertFalse(replay(steps))

    def test_promotion_invalidates_another_members_view(self):
        steps = [
            "book X A",
            "book X B",
            "book X C",
            "account C",
            "leave X A",
            "account C",
        ]
        self.assertEqual(replay(steps), {"stale account"})

    def test_malformed_evidence(self):
        for invalid in ["book Z A", "grant P 1 A -1", "move X C E", "account Z"]:
            self.assertFalse(replay(EXAMPLES["queue order"] + [invalid]))


if __name__ == "__main__":
    unittest.main()
