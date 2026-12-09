#!/usr/bin/env python3
"""Score blind mobile-first design benchmark ballots with Fired vs. Skipped attribution.

Usage:
    python benchmarks/mobile-design/scoring.py <results-dir> [--markdown]

Expected files in <results-dir>:
    arms.json        - { "<armId>": { "name": "...", "repo": "...", "baseline": bool? } }
    blind-maps.json  - { "m1": { "A": "a1", ... }, ... }
    audit.json       - { "m1": { "a1": { "candidateAutoTriggered": bool, "itemCount": int, ... } } }
    ballots/*.json   - One ballot JSON per judge (`human.json` treated as human judge; others as AI panel)
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

TESTS = ["m1", "m2", "m3", "m4", "m5"]
CATEGORIES = ["mobile_craft", "thumb_ergonomics", "hierarchy_clarity", "flow_states"]


def score_judge(
    ballot: dict,
    blind_maps: dict[str, dict[str, str]],
    arm_ids: list[str],
    only_tests: list[str] | None = None,
) -> tuple[dict[str, float], dict[str, dict[str, float]], dict[str, int]]:
    pts = {a: 0.0 for a in arm_ids}
    cat_pts = {a: {c: 0.0 for c in CATEGORIES} for a in arm_ids}
    wins = {a: 0 for a in arm_ids}
    max_total = 0.0
    max_cat = {c: 0.0 for c in CATEGORIES}

    for tid in only_tests or TESTS:
        tv = ballot.get("tests", {}).get(tid)
        if not tv:
            continue
        bmap = blind_maps[tid]
        for cid in CATEGORIES:
            rank = tv.get("categories", {}).get(cid, {})
            if rank.get("first"):
                max_total += 3.0
                max_cat[cid] += 3.0
                a1 = bmap[rank["first"]]
                pts[a1] += 3.0
                cat_pts[a1][cid] += 3.0
            if rank.get("second"):
                a2 = bmap[rank["second"]]
                pts[a2] += 2.0
                cat_pts[a2][cid] += 2.0
            if rank.get("third"):
                a3 = bmap[rank["third"]]
                pts[a3] += 1.0
                cat_pts[a3][cid] += 1.0
        if tv.get("overallWinner"):
            max_total += 3.0
            aw = bmap[tv["overallWinner"]]
            pts[aw] += 3.0
            wins[aw] += 1
        if tv.get("overallRunnerUp"):
            ar = bmap[tv["overallRunnerUp"]]
            pts[ar] += 1.5

    pct = {
        a: round((pts[a] / max_total) * 100.0, 1) if max_total > 0 else 0.0
        for a in arm_ids
    }
    cat_pct = {
        a: {
            c: round((cat_pts[a][c] / max_cat[c]) * 100.0, 1) if max_cat[c] > 0 else 0.0
            for c in CATEGORIES
        }
        for a in arm_ids
    }
    return pct, cat_pct, wins


def main() -> int:
    parser = argparse.ArgumentParser(description="Score blind mobile-first design benchmark ballots.")
    parser.add_argument("results_dir", type=Path, help="Path to a mobile benchmark results directory")
    parser.add_argument("--markdown", action="store_true", help="Format output as Markdown tables")
    args = parser.parse_args()

    rdir: Path = args.results_dir
    arms: dict[str, dict] = json.loads((rdir / "arms.json").read_text(encoding="utf-8"))
    blind_maps: dict[str, dict[str, str]] = json.loads(
        (rdir / "blind-maps.json").read_text(encoding="utf-8")
    )
    audit: dict[str, dict[str, dict]] = json.loads((rdir / "audit.json").read_text(encoding="utf-8"))

    ballots_dir = rdir / "ballots"
    human_ballot = None
    ai_ballots: dict[str, dict] = {}
    for fp in sorted(ballots_dir.glob("*.json")):
        data = json.loads(fp.read_text(encoding="utf-8"))
        rid = data.get("reviewerId") or fp.stem
        if rid == "human" or fp.stem == "human":
            human_ballot = data
        else:
            ai_ballots[rid] = data

    arm_ids = list(arms.keys())
    ai_ids = list(ai_ballots.keys())

    human_scored = score_judge(human_ballot, blind_maps, arm_ids) if human_ballot else None
    ai_scored = {rid: score_judge(b, blind_maps, arm_ids) for rid, b in ai_ballots.items()}

    rows = []
    for a in arm_ids:
        h_pct = human_scored[0][a] if human_scored else None
        ai_avg = (
            round(sum(ai_scored[r][0][a] for r in ai_ids) / len(ai_ids), 1) if ai_ids else None
        )
        if h_pct is not None and ai_avg is not None:
            comb_5050 = round(0.5 * h_pct + 0.5 * ai_avg, 1)
            comb_eq = round((h_pct + sum(ai_scored[r][0][a] for r in ai_ids)) / (1 + len(ai_ids)), 1)
        elif h_pct is not None:
            comb_5050 = comb_eq = h_pct
        else:
            comb_5050 = comb_eq = ai_avg or 0.0

        h_wins = human_scored[2][a] if human_scored else 0
        ai_wins = sum(ai_scored[r][2][a] for r in ai_ids)
        is_baseline = bool(arms[a].get("baseline"))

        fired_scores = []
        skipped_scores = []
        for t in TESTS:
            ht = score_judge(human_ballot, blind_maps, arm_ids, [t])[0][a] if human_ballot else None
            at = (
                sum(score_judge(ai_ballots[r], blind_maps, arm_ids, [t])[0][a] for r in ai_ids)
                / len(ai_ids)
                if ai_ids
                else None
            )
            if ht is not None and at is not None:
                ct = 0.5 * ht + 0.5 * at
            else:
                ct = ht if ht is not None else (at or 0.0)

            fired = bool(audit.get(t, {}).get(a, {}).get("candidateAutoTriggered"))
            if is_baseline or not fired:
                skipped_scores.append(ct)
            else:
                fired_scores.append(ct)

        avg_fired = round(sum(fired_scores) / len(fired_scores), 1) if fired_scores else None
        avg_skipped = round(sum(skipped_scores) / len(skipped_scores), 1) if skipped_scores else None
        n_fired = len(fired_scores)
        avg_items = round(
            sum(audit.get(t, {}).get(a, {}).get("itemCount", 0) for t in TESTS) / len(TESTS), 1
        )

        rows.append(
            {
                "armId": a,
                "name": arms[a]["name"],
                "comb_5050": comb_5050,
                "comb_eq": comb_eq,
                "human": h_pct,
                "ai_avg": ai_avg,
                "h_wins": h_wins,
                "ai_wins": ai_wins,
                "fired": "—" if is_baseline else f"{n_fired}/{len(TESTS)}",
                "avg_fired": avg_fired,
                "avg_skipped": avg_skipped,
                "avg_items": avg_items,
            }
        )

    rows.sort(key=lambda r: (r["comb_5050"], r["h_wins"] + r["ai_wins"]), reverse=True)

    fmt_opt = lambda v: "—" if v is None else f"{v:.1f}"

    if args.markdown:
        print("| Rank | Skill | 50/50 | Equal Panel | Human | AI Avg | Wins | Fired | When Fired | When Skipped | Avg Items |")
        print("|---:|---|---:|---:|---:|---:|---:|---|---:|---:|---:|")
        for idx, r in enumerate(rows, 1):
            print(
                f"| {idx} | {r['name']} | {r['comb_5050']:.1f} | {r['comb_eq']:.1f} | "
                f"{fmt_opt(r['human'])} | {fmt_opt(r['ai_avg'])} | {r['h_wins']}H+{r['ai_wins']}AI | "
                f"{r['fired']} | {fmt_opt(r['avg_fired'])} | {fmt_opt(r['avg_skipped'])} | {r['avg_items']:.1f} |"
            )
    else:
        print("=== MOBILE-FIRST COMBINED LEADERBOARD ===")
        for idx, r in enumerate(rows, 1):
            print(
                f"#{idx} {r['name']:24s} | 50/50={r['comb_5050']:4.1f} | Eq={r['comb_eq']:4.1f} | "
                f"Human={fmt_opt(r['human']):>4s} | AI={fmt_opt(r['ai_avg']):>4s} | "
                f"Wins={r['h_wins']}H+{r['ai_wins']}AI | Fired={r['fired']:>3s} | "
                f"WhenFired={fmt_opt(r['avg_fired']):>4s} | WhenSkipped={fmt_opt(r['avg_skipped']):>4s}"
            )

        print("\n=== PER-APP WINNERS ===")
        all_judges = ([("human", human_ballot)] if human_ballot else []) + list(ai_ballots.items())
        for t in TESTS:
            parts = []
            for jid, b in all_judges:
                wl = b.get("tests", {}).get(t, {}).get("overallWinner")
                if not wl:
                    continue
                wa = blind_maps[t][wl]
                is_base = bool(arms[wa].get("baseline"))
                fired = bool(audit.get(t, {}).get(wa, {}).get("candidateAutoTriggered"))
                tag = "BASE" if is_base else ("FIRED" if fired else "SKIPPED")
                parts.append(f"{jid}={arms[wa]['name']}({tag})")
            print(f"  {t}: " + " | ".join(parts))

    return 0


if __name__ == "__main__":
    sys.exit(main())
