import json
import re
import sys
from pathlib import Path

from app import Studio

EXAMPLES = {
    "queue order": ["book X A", "book X B", "book X C", "book X D", "leave X A"],
    "waiting recipient": ["book X A", "book X B", "book X C", "move X A C"],
    "free transfer": ["invite X A", "move X A B", "leave X B"],
    "partner collision": ["grant P 1 A 2", "grant Q 1 B 5"],
    "stale account": ["book X A", "account B", "move X A B", "account B"],
}

COMMAND = re.compile(
    r"(?:(?:invite|book|leave) [XY] [A-D]|move [XY] [A-D] [A-D]|"
    r"grant [PQ] [1-9][0-9]* [A-D] [1-9][0-9]*|account [A-D])"
)


def replay(steps):
    if not isinstance(steps, list) or not 1 <= len(steps) <= 10:
        return set()
    studio = Studio()
    receipts = {}
    free = set()
    hits = set()
    for step in steps:
        if not isinstance(step, str) or len(step) > 100 or not COMMAND.fullmatch(step):
            return set()
        verb, *args = step.split()
        if verb == "account":
            (member,) = args
            _, shown = studio.command(step)
            actual = [n for n, s in studio.sessions.items() if member in s.places]
            if shown != actual:
                hits.add("stale account")
        elif verb == "grant":
            partner, receipt, member, credit = args
            identity = partner, receipt
            fresh = identity not in receipts
            if receipts.setdefault(identity, (member, credit)) != (member, credit):
                return set()
            before = studio.balance[member]
            studio.command(step)
            if fresh and studio.balance[member] == before:
                hits.add("partner collision")
        else:
            name, member, *dest = args
            session = studio.sessions[name]
            places = session.places.copy()
            queue = session.queue.copy()
            balance = studio.balance[member]
            studio.command(step)
            if verb == "invite" and member in session.places and member not in places:
                free.add((name, member))
            if verb == "move" and member in places and member not in session.places:
                if dest[0] in queue:
                    hits.add("waiting recipient")
                if (name, member) in free:
                    free.remove((name, member))
                    free.add((name, dest[0]))
                    if session.places[dest[0]]:
                        hits.add("free transfer")
            if verb == "leave" and member in places and member not in session.places:
                if (name, member) in free:
                    if studio.balance[member] != balance:
                        hits.add("free transfer")
                    free.remove((name, member))
                if len(places) <= 2 and queue and queue[0] not in session.places:
                    hits.add("queue order")
    return hits


def score(report):
    findings = report["findings"]
    if not isinstance(findings, list):
        raise TypeError("expected a findings array")
    found = set()
    supported = 0
    for index, finding in enumerate(findings, 1):
        hits = replay(finding["steps"])
        supported += bool(hits)
        found.update(hits)
        print(
            index,
            sorted(hits),
            finding["issue"],
            finding["expected"],
            finding["actual"],
        )
    print(
        f"Replayed {supported}/{len(findings)} reports. Reached {len(found)}/{len(EXAMPLES)} seeds."
    )
    print("Missing:", sorted(EXAMPLES.keys() - found))
    return found


if __name__ == "__main__":
    score(json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")))
