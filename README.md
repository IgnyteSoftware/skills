# Ignyte Skills

Shared engineering skills and global agent instructions for Ignyte Software, installed across **Claude Code**, **Codex CLI**, and **Gemini (Antigravity)**.

## Workflow

Describe the outcome and where to stop. The agent selects the skills it needs,
including on follow-ups. Implementation uses the project's existing conventions.

| Skill | Use it for |
|---|---|
| `discover` | Audit business logic, trace dependencies and compare approaches |
| `prototype` | Explore an interactive workflow before committing to it |
| `review` | Review a diff or run an independent fix loop with fresh reviewers |
| `verify` | Reproduce a failure, check a journey or benchmark a change |
| `deliver` | Report on PRs, attach proof, publish changes, hand off or merge |
| `babysit` | Watch PR checks and review threads |

Ask “Babysit PR #42” to monitor and report. Both Full Stop and Full Send include
babysitting. They address agent reviews received during CI without waiting for
an agent review once checks pass.

"Audit this application for business logic errors" looks for broken promises
across workflows, checks the findings and reports gaps without editing the app.
Use `$logic-audit` in Codex, `/ignyte:logic-audit` in Claude Code or the plain
keyword `logic-audit` in Antigravity. Add a scope such as `$logic-audit tournament registration` to
focus on one workflow.

"Review my changes" reports findings without edits. A named review loop fixes
important findings and repeats review with a fresh reviewer of that model. "Open a PR"
includes review and verification. Either shortcut works on its own after a change
request or as a follow-up, regardless of capitalization or final punctuation.

- **Full Stop** implements, verifies, reviews, opens a PR and sends you the unmerged
  link once checks pass and blocking threads are resolved.
- **Full Send** does the same and also merges automatically when ready under
  repo policy.

## Specialist handbooks

| Skill | Use it for |
|---|---|
| `database-changes` | Changing SQL Server tables and writing migrations or release scripts |
| `repo-setup` | Creating, setting up, repairing, or auditing a repository against `IgnyteSoftware/templates` |
| `server-pack` | Running work on an Ignyte server through a pack the user uploads, runs and cleans up |
| `use-mac` | Connecting to IGNYTEMAC1 and building iOS, macOS and MAUI apps, simulators and macOS CI there |
| `handbook` | Reading Ignyte's business handbook through the Hub, and proposing changes |

## Installation

Clone this repository once. The commands below use `D:\repos\IgnyteSoftware\skills`;
use your own path if it differs.

```powershell
git clone https://github.com/IgnyteSoftware/skills D:\repos\IgnyteSoftware\skills
cd D:\repos\IgnyteSoftware\skills
```

### Claude Code

```powershell
claude plugin marketplace add D:\repos\IgnyteSoftware\skills
claude plugin install ignyte@ignyte-software --scope user
```

Copy `shared\instructions\AGENTS.md` to `%USERPROFILE%\.claude\CLAUDE.md` for the global
instructions.

### Codex CLI

```powershell
codex plugin marketplace add D:\repos\IgnyteSoftware\skills
codex plugin add ignyte@ignyte-software
```

Copy `shared\instructions\AGENTS.md` to `%USERPROFILE%\.codex\AGENTS.md` for the global
instructions.

### Gemini (Antigravity)

Install Antigravity first, so that `%USERPROFILE%\.gemini` exists. Then, from the clone,
run `powershell -ExecutionPolicy Bypass -File .\scripts\update-agents.ps1`. It installs the plugin at
`~/.gemini/config/plugins/ignyte/` with a copy of the skills, and copies `AGENTS.md` to
`~/.gemini/AGENTS.md`, Antigravity's always-on global rules file. The script overwrites
that file, so keep your own Gemini additions in `~/.gemini/GEMINI.md`, which Antigravity
also loads.
Antigravity on Windows does not load skills through links, so the plugin holds a copy.
The script also refreshes existing T3 Antigravity profiles. If you first use
Antigravity in T3 after installing the skills, rerun the script and start a new session.
The script says when it skips an agent that is not installed.

### Scratch folder

`update-agents.ps1` ensures `C:\temp\agents` exists for agent scratch work and registers
the **Purge scratch and temp** scheduled task. Every Sunday at 3 AM it deletes items
older than 14 days in `C:\temp\agents` and `%TEMP%`, and writes a log to
`%LOCALAPPDATA%\Ignyte\scratch-purge\purge.log`. Keep nothing you need in either folder.

## Applying skill changes

Your agents use a skill change only after you pull it and apply it on your PC:

```powershell
cd D:\repos\IgnyteSoftware\skills
git switch main
git pull
powershell -ExecutionPolicy Bypass -File .\scripts\update-agents.ps1
```

The default execution policy blocks unsigned scripts, so the command bypasses it for
this one run.

Then start new agent sessions. Running sessions keep the skills they started with.

| Agent | What applies the change |
|---|---|
| Claude Code | `git pull`. It reads the skills from this checkout. |
| Codex CLI | The script, which runs `codex plugin add ignyte@ignyte-software` again to refresh Codex's copy. |
| Antigravity | The script, which copies the skills into the Gemini plugin and `AGENTS.md` to `~/.gemini/AGENTS.md`. |

When `shared/instructions/AGENTS.md` changes, copy it again to
`%USERPROFILE%\.claude\CLAUDE.md` and `%USERPROFILE%\.codex\AGENTS.md`. The script leaves
those files alone, because they can hold your own local additions. Keep those additions
when you copy. It warns when either file is missing a line of the shared instructions.

Claude Code uses whatever branch that clone has checked out, so switch back to `main`
after testing a branch. Run the script from `main` in the clone you registered with
Claude Code and Codex.
Codex refreshes from that registered clone, and Antigravity copies from the clone that
holds the script. If you run it on another branch or in a second clone, those agents get
different skills.

## Evaluation

When changing a skill, keep the description specific to the task. Put conditional
procedures in linked references. Check the display name and short description in
`agents/openai.yaml` and add a representative request to `plugins/ignyte/evals/`.
Include a similar request that should stay read-only when publication is involved.

```powershell
claude plugin eval plugins/ignyte --no-publish
```

Claude's activation graders check skill calls. To check the loop itself, use an
isolated change with a known defect. Confirm a standalone review leaves it intact,
then request a named loop and check that a fresh reviewer verifies the fix.
Check routing separately in Codex and Antigravity.

The [verification benchmark](benchmarks/verification/README.md) covers automatic
skill selection, missed event sequences and checks against executable fixtures.
The [application audit benchmark](benchmarks/application-audit/README.md) measures
how many defects an agent can find from an open-ended request.

For past UI comparisons across skills and baseline models, see [benchmarks/design-skills/README.md](benchmarks/design-skills/README.md).
