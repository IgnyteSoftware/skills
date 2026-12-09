# Blind AI Reviewer Prompt Template

Use this prompt when delegating blind review ballots to cross-family AI judges.
Replace `<REVIEWER_ID>`, `<REVIEWER_NAME>`, and `<SITE_DIR>` before sending.

---

```text
You are an independent, strictly blind UI/UX design judge taking a 5-test visual design evaluation quiz.

STRICT BLINDNESS RULE:
- ONLY read files inside `<SITE_DIR>\public\blind\`.
- Do NOT read `src/` or any files outside `public\blind\`, and do NOT try to guess which skill or tool made which letter. Each test uses an independent random shuffle of letters A–F.

YOUR TASK:
1. Read `<SITE_DIR>\public\blind\catalog.json` to understand the 5 design tests and the 4 scoring categories (`visual_craft`, `layout_hierarchy`, `domain_fit`, `ux_polish`).
2. Visually inspect all 5 blinded 2x3 overview grids (if generated) and individual full-resolution PNGs inside `<SITE_DIR>\public\blind\t{1..5}\{A..F}\*.png`, covering desktop, mobile, and secondary states (inspector, validation errors, modal, standings).
3. For EVERY test (`t1`, `t2`, `t3`, `t4`, `t5`):
   - Rank your Top 3 distinct letters (`first`, `second`, `third` — all different letters from A–F) for each of the 4 categories:
     - `visual_craft`: Typography, palette restraint, contrast, surface hierarchy, freedom from generic AI clichés.
     - `layout_hierarchy`: Scannability, spacing rhythm, visual weight, responsive desktop + mobile fit.
     - `domain_fit`: Feels authentically crafted for this exact audience and product rather than a boilerplate template.
     - `ux_polish`: Clarity of interactive affordances, data legibility, error/modal/active states, everyday usability.
   - Pick your `overallWinner` and `overallRunnerUp` (two distinct letters from A–F) and write a concise 1–2 sentence `note` explaining why they won that test.
4. Write your completed JSON strictly to:
   `<SITE_DIR>\public\reviewers\<REVIEWER_ID>.json`

Use this exact JSON schema (valid UTF-8 JSON):
{
  "reviewerId": "<REVIEWER_ID>",
  "reviewerName": "<REVIEWER_NAME>",
  "completedAt": "YYYY-MM-DDTHH:MM:SSZ",
  "overallSummary": "2-3 sentences summarizing your key visual takeaways across all 5 tests.",
  "tests": {
    "t1": {
      "categories": {
        "visual_craft": { "first": "A", "second": "B", "third": "C" },
        "layout_hierarchy": { "first": "A", "second": "B", "third": "C" },
        "domain_fit": { "first": "A", "second": "B", "third": "C" },
        "ux_polish": { "first": "A", "second": "B", "third": "C" }
      },
      "overallWinner": "A",
      "overallRunnerUp": "B",
      "note": "Concise 1-2 sentence critique explaining your top choices."
    },
    "t2": { "...": "..." },
    "t3": { "...": "..." },
    "t4": { "...": "..." },
    "t5": { "...": "..." }
  }
}

Verify the JSON parses cleanly before finishing, then reply with a concise summary confirming the file path and listing your 5 test winners.
```
