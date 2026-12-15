# Ignyte Skills

Shared engineering skills and global agent instructions for Ignyte Software, installed across **Claude Code**, **Codex CLI**, and **Gemini (Antigravity)**.

## Skills

| Skill | Use it for |
|---|---|
| `review` | Reviewing a diff or PR with a cross-family reviewer, review loops, sol loops, or councils |
| `pull-requests` | Opening, describing, babysitting, and merging PRs, including `full send` and `full stop` |
| `pr-media` | Attaching screenshots and videos to PRs with `gh --attach` |
| `coordinate` | Running several agents to deliver a batch of features, issues, or PRs |
| `issues` | Writing, splitting, and triaging GitHub issues |
| `database-changes` | Changing SQL Server tables and writing migrations or release scripts |
| `repo-setup` | Creating, setting up, repairing, or auditing a repository against `IgnyteSoftware/templates` |
| `server-pack` | Running work on an Ignyte server through a pack the user uploads, runs and cleans up |
| `use-mac` | Connecting to IGNYTEMAC1 and building iOS, macOS and MAUI apps, simulators and macOS CI there |
| `handbook` | Reading Ignyte's business handbook through the Hub, and proposing changes |
| `design` | Designing or restyling UI, marketing pages, or design systems, with Ignyte's design scheme as the default |
| `prototype` | Showing a finished experience with simulated data and comparing alternative workflows |
| `writing` | Tightening prose people will read |
| `writing-for-agents` | Writing and maintaining skills, `AGENTS.md`, and agent instructions |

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
The script says when it skips an agent that is not installed.

### Scratch folder

`update-agents.ps1` also gives agents one place for scratch work. If the user variable
`IGNYTE_SCRATCH` isn't set, it sets it to `D:\scratch`, or `%LOCALAPPDATA%\scratch` when
there is no D: drive. Set it yourself first to use another folder. The script also
registers the **Purge scratch and temp** scheduled task. Every Sunday at 3 AM it deletes
anything older than 14 days in `IGNYTE_SCRATCH` and `%TEMP%`, and it writes a log to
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

```powershell
claude plugin eval plugins/ignyte
```

For rendered UI comparisons of `design` against other skills or baseline models, see [benchmarks/design-skills/README.md](benchmarks/design-skills/README.md).
