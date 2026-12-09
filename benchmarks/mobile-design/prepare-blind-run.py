#!/usr/bin/env python3
"""Prepare a blinded mobile-first benchmark run directory (A-F shuffle, catalog.json, and 2x3 grids).

Usage:
    python benchmarks/mobile-design/prepare-blind-run.py `
        --shots <path/to/shots> `
        --arms <path/to/arms.json> `
        --audit <path/to/audit.json> `
        --out <path/to/run-dir> `
        [--seed mobile-bench-r1]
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
LETTERS = ["A", "B", "C", "D", "E", "F"]


def make_blind_maps(arm_ids: list[str], test_ids: list[str], seed: str) -> dict[str, dict[str, str]]:
    if len(arm_ids) > len(LETTERS):
        raise ValueError(f"Supports at most {len(LETTERS)} arms per run; got {len(arm_ids)}")
    rng = random.Random(int(hashlib.sha256(seed.encode("utf-8")).hexdigest()[:12], 16))
    maps: dict[str, dict[str, str]] = {}
    for tid in test_ids:
        shuffled = list(arm_ids)
        rng.shuffle(shuffled)
        maps[tid] = {LETTERS[i]: shuffled[i] for i in range(len(shuffled))}
    return maps


def make_grids(blind_root: Path, tests: list[dict], arm_count: int) -> None:
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        print("[WARN] Pillow not installed; skipping 2x3 overview grid generation.")
        return

    grids_dir = blind_root / "grids"
    grids_dir.mkdir(parents=True, exist_ok=True)
    cols = min(3, arm_count)
    rows = (arm_count + cols - 1) // cols
    cell_w, cell_h, pad, hdr = 420, 840, 24, 44

    try:
        font = ImageFont.truetype("arialbd.ttf", 24)
    except Exception:
        font = ImageFont.load_default()

    for t in tests:
        tid = t["id"]
        primary = t["primaryView"]
        pfile = next(v["file"] for v in t["views"] if v["id"] == primary)
        w = pad + cols * (cell_w + pad)
        h = pad + rows * (cell_h + hdr + pad)
        canvas = Image.new("RGB", (w, h), (15, 23, 42))
        draw = ImageDraw.Draw(canvas)

        for idx in range(arm_count):
            letter = LETTERS[idx]
            r, c = divmod(idx, cols)
            x0 = pad + c * (cell_w + pad)
            y0 = pad + r * (cell_h + hdr + pad)
            draw.rectangle([x0, y0, x0 + cell_w, y0 + hdr], fill=(30, 41, 59))
            draw.text((x0 + 14, y0 + 8), f"Design {letter}", fill=(248, 250, 252), font=font)
            img_path = blind_root / tid / letter / pfile
            if img_path.exists():
                with Image.open(img_path) as im:
                    im = im.convert("RGB")
                    scale = cell_w / im.width
                    new_h = max(1, int(im.height * scale))
                    resized = im.resize((cell_w, new_h), Image.Resampling.LANCZOS)
                    crop = resized.crop((0, 0, cell_w, min(cell_h, new_h)))
                    canvas.paste(crop, (x0, y0 + hdr))

        out_path = grids_dir / f"{tid}_blind.png"
        canvas.save(out_path, optimize=True)


def main() -> int:
    parser = argparse.ArgumentParser(description="Stage a blinded mobile-first benchmark run.")
    parser.add_argument("--shots", required=True, type=Path, help="Directory with <m1..m5>/<armId>/*.png")
    parser.add_argument("--arms", required=True, type=Path, help="JSON mapping armId -> {name, repo, baseline?}")
    parser.add_argument("--audit", required=True, type=Path, help="JSON mapping testId -> armId -> audit stats")
    parser.add_argument("--out", required=True, type=Path, help="Output run directory")
    parser.add_argument("--seed", default="ignyte-mobile-bench", help="Deterministic shuffle seed")
    parser.add_argument("--blind-maps", type=Path, help="Optional pre-existing blind-maps.json to reuse")
    args = parser.parse_args()

    spec = json.loads(PROMPTS_FILE.read_text(encoding="utf-8"))
    arms: dict[str, dict] = json.loads(args.arms.read_text(encoding="utf-8"))
    arm_ids = list(arms.keys())
    test_ids = [t["id"] for t in spec["tests"]]

    if args.blind_maps and args.blind_maps.exists():
        blind_maps = json.loads(args.blind_maps.read_text(encoding="utf-8"))
    else:
        blind_maps = make_blind_maps(arm_ids, test_ids, args.seed)

    out_dir: Path = args.out
    blind_root = out_dir / "blind"
    if blind_root.exists():
        shutil.rmtree(blind_root)
    blind_root.mkdir(parents=True, exist_ok=True)
    (out_dir / "ballots").mkdir(parents=True, exist_ok=True)

    shutil.copy2(args.arms, out_dir / "arms.json")
    shutil.copy2(args.audit, out_dir / "audit.json")
    (out_dir / "blind-maps.json").write_text(json.dumps(blind_maps, indent=2), encoding="utf-8")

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
                if not sf.exists():
                    raise FileNotFoundError(f"Missing screenshot: {sf}")
                shutil.copy2(sf, dst_dir / v["file"])
                available[v["id"]] = f"blind/{tid}/{letter}/{v['file']}"
            designs.append({"letter": letter, "views": available})
        catalog_tests.append(
            {
                "id": tid,
                "code": t["code"],
                "title": t["title"],
                "subtitle": t["subtitle"],
                "brief": t["brief"],
                "primaryView": t["primaryView"],
                "views": t["views"],
                "gridFile": f"blind/grids/{tid}_blind.png",
                "designs": designs,
            }
        )

    catalog = {
        "title": "Mobile-First Design Benchmark — Blind Review",
        "viewport": spec["viewport"],
        "categories": spec["categories"],
        "tests": catalog_tests,
    }
    (blind_root / "catalog.json").write_text(json.dumps(catalog, indent=2), encoding="utf-8")
    make_grids(blind_root, spec["tests"], len(arm_ids))
    print(f"Prepared blinded mobile benchmark run in {out_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
