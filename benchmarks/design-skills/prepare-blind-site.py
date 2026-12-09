#!/usr/bin/env python3
"""Prepare the blind showcase & quiz report site from any benchmark run's screenshots.

Usage:
    python benchmarks/design-skills/prepare-blind-site.py `
        --shots <path/to/shots> `
        --arms <path/to/arms.json> `
        --audit <path/to/audit.json> `
        [--seed-t3 <path/to/t3-seed-dir>] `
        [--out-blind-maps <path/to/blind-maps.json>]
"""

from __future__ import annotations

import argparse
import hashlib
import json
import random
import shutil
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROMPTS_FILE = HERE / "prompts.json"
SITE_DIR = HERE / "report-site"
LETTERS = ["A", "B", "C", "D", "E", "F"]


def make_blind_maps(arm_ids: list[str], seed: str) -> dict[str, dict[str, str]]:
    if len(arm_ids) > len(LETTERS):
        raise ValueError(f"Supports at most {len(LETTERS)} arms per run; got {len(arm_ids)}")
    rng = random.Random(int(hashlib.sha256(seed.encode("utf-8")).hexdigest()[:12], 16))
    maps: dict[str, dict[str, str]] = {}
    for tid in ["t1", "t2", "t3", "t4", "t5"]:
        shuffled = list(arm_ids)
        rng.shuffle(shuffled)
        maps[tid] = {LETTERS[i]: shuffled[i] for i in range(len(shuffled))}
    return maps


def main() -> int:
    parser = argparse.ArgumentParser(description="Stage blinded assets into report-site/")
    parser.add_argument("--shots", required=True, type=Path, help="Directory with <t1..t5>/<armId>/*.png")
    parser.add_argument("--arms", required=True, type=Path, help="JSON mapping armId -> profile metadata")
    parser.add_argument("--audit", type=Path, help="Optional skill-trigger audit JSON")
    parser.add_argument("--seed-t3", type=Path, help="Optional folder with desktop.png / mobile.png for Test 3 seed")
    parser.add_argument("--seed", default="ignyte-design-bench", help="Deterministic shuffle seed")
    parser.add_argument("--blind-maps", type=Path, help="Optional pre-existing blind-maps.json to reuse")
    parser.add_argument("--out-blind-maps", type=Path, help="Optional path to write generated blind-maps.json")
    args = parser.parse_args()

    spec = json.loads(PROMPTS_FILE.read_text(encoding="utf-8"))
    arms = json.loads(args.arms.read_text(encoding="utf-8"))
    audit = json.loads(args.audit.read_text(encoding="utf-8")) if args.audit and args.audit.exists() else {}
    arm_ids = list(arms.keys())

    if args.blind_maps and args.blind_maps.exists():
        blind_maps = json.loads(args.blind_maps.read_text(encoding="utf-8"))
    else:
        blind_maps = make_blind_maps(arm_ids, args.seed)

    if args.out_blind_maps:
        args.out_blind_maps.parent.mkdir(parents=True, exist_ok=True)
        args.out_blind_maps.write_text(json.dumps(blind_maps, indent=2), encoding="utf-8")

    blind_root = SITE_DIR / "public" / "blind"
    reviewers_root = SITE_DIR / "public" / "reviewers"
    if blind_root.exists():
        shutil.rmtree(blind_root)
    blind_root.mkdir(parents=True, exist_ok=True)
    reviewers_root.mkdir(parents=True, exist_ok=True)

    catalog_tests = []
    for t in spec["tests"]:
        tid = t["id"]
        bmap = blind_maps[tid]
        designs = []
        for letter, arm_id in bmap.items():
            src_dir = args.shots / tid / arm_id
            dst_dir = blind_root / tid / letter
            dst_dir.mkdir(parents=True, exist_ok=True)
            available = {}
            for v in t["views"]:
                sf = src_dir / v["file"]
                if sf.exists():
                    shutil.copy2(sf, dst_dir / v["file"])
                    available[v["id"]] = f"/blind/{tid}/{letter}/{v['file']}"
            designs.append({"letter": letter, "views": available})

        seed_urls = None
        if t.get("hasSeed") and args.seed_t3 and args.seed_t3.exists():
            seed_dst = blind_root / tid / "seed"
            seed_dst.mkdir(parents=True, exist_ok=True)
            seed_urls = {}
            for fname, key in [("desktop.png", "desktop"), ("mobile.png", "mobile")]:
                sf = args.seed_t3 / fname
                if sf.exists():
                    shutil.copy2(sf, seed_dst / fname)
                    seed_urls[key] = f"/blind/{tid}/seed/{fname}"

        grid_file = blind_root / "grids" / f"{tid}_blind.png"
        grid_url = f"/blind/grids/{tid}_blind.png" if grid_file.exists() else None

        catalog_tests.append(
            {
                "id": tid,
                "code": t["code"],
                "title": t["title"],
                "subtitle": t["subtitle"],
                "brief": t["brief"],
                "primaryView": t["primaryView"],
                "accentMode": t["accentMode"],
                "views": t["views"],
                "seed": seed_urls,
                "gridUrl": grid_url,
                "designs": designs,
            }
        )

    catalog = {
        "title": "Design Skill Benchmark — Blind Review",
        "categories": spec["categories"],
        "tests": catalog_tests,
    }
    (blind_root / "catalog.json").write_text(json.dumps(catalog, indent=2), encoding="utf-8")

    reviewers_roster = [
        {"id": "fable", "name": "Claude Fable 5.2", "short": "Fable", "provider": "Anthropic", "color": "#0d9488"},
        {"id": "opus", "name": "Claude Opus 5.5", "short": "Opus", "provider": "Anthropic", "color": "#4f46e5"},
        {"id": "astra", "name": "GPT 6.0 Astra", "short": "Astra 6.0", "provider": "OpenAI", "color": "#d97706"},
        {"id": "neon", "name": "Gemini 4 Neon", "short": "Neon", "provider": "Google", "color": "#e11d48"},
    ]
    (reviewers_root / "roster.json").write_text(json.dumps(reviewers_roster, indent=2), encoding="utf-8")

    run_details = {}
    for t in spec["tests"]:
        tid = t["id"]
        run_details[tid] = {}
        for arm_id in arm_ids:
            row = audit.get(tid, {}).get(arm_id, {})
            run_details[tid][arm_id] = {
                "itemCount": row.get("itemCount", 0),
                "candidateSkills": row.get("candidateSkills", []),
                "candidateAutoTriggered": bool(row.get("candidateAutoTriggered", False)),
                "scriptsRun": row.get("scriptsRun", []),
                "askedUserCount": row.get("askedUserCount", 0),
                "stopHookHits": row.get("stopHookHits", 0),
            }

    data_dir = SITE_DIR / "src" / "data"
    data_dir.mkdir(parents=True, exist_ok=True)
    (data_dir / "catalogData.ts").write_text(
        "import type { CatalogData, ReviewerRosterEntry } from '../types';\n\n"
        f"export const CATALOG_DATA: CatalogData = {json.dumps(catalog, indent=2)};\n"
        f"export const REVIEWERS_ROSTER: ReviewerRosterEntry[] = {json.dumps(reviewers_roster, indent=2)};\n",
        encoding="utf-8",
    )
    (data_dir / "revealData.ts").write_text(
        "import type { RevealData } from '../types';\n\n"
        f"export const REVEAL_DATA: RevealData = {json.dumps({'blindMaps': blind_maps, 'arms': arms, 'runs': run_details}, indent=2)};\n",
        encoding="utf-8",
    )
    print(f"Prepared blind review site in {SITE_DIR}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
