# Ignyte Skills

Shared engineering skills and global agent instructions for Ignyte Software, installed across **Claude Code**, **Codex CLI**, and **Gemini (Antigravity)**.

## Skills

| Skill | Use it for |
|---|---|
| `explore` | Turning a fuzzy idea into decided ground before anything is built |
| `research` | Settling a fact, comparing options, or learning how something works |
| `handbook` | Reading Ignyte's business handbook through the Hub, and proposing what it lacks |
| `mac-setup` | Connecting a developer's T3 Code to the shared Mac IGNYTEMAC1 over SSH |
| `server-pack` | Running work on an Ignyte server through a pack the user uploads, runs and cleans up |
| `use-mac` | Building and running iOS, macOS and MAUI apps, simulators and macOS CI on IGNYTEMAC1 |
| `spec` | Writing a contract for a change too large or shared for one issue |
| `prototype` | Building a throwaway mock-up to settle a design or behaviour question |
| `issues` | Writing, splitting, and triaging GitHub issues |
| `pull-requests` | Opening, describing, babysitting, and merging pull requests |
| `full-send` | Carrying a change to a merged PR (`full send`) or ready to merge (`full stop`) unattended |
| `coordinate` | Running several agents to deliver a batch of features, issues, or PRs |
| `pr-media` | Attaching screenshots and videos to PRs with `gh --attach` |
| `review` | Reviewing a diff/PR, running bounded review loops, sol loops, or councils |
| `diagnose` | Reproducing a bug, crash, or slowdown and finding its root cause |
| `design` | Designing or restyling UI from a product's `DESIGN.md` |
| `design-review` | Critiquing UI from screenshots in a fresh context |
| `database-changes` | Changing SQL Server tables and writing migrations or release scripts |
| `writing` | Tightening prose people will read into plain, concrete language |
| `writing-for-agents` | Writing and maintaining skills, `AGENTS.md`, and agent instructions |
| `repo-setup` | Creating a repository or starting the real build of an app, or setting up, repairing, or auditing one against `IgnyteSoftware/templates` |
| `modern-web-guidance` | Looking up modern HTML, CSS, and client-side JS patterns before writing web UI (vendored from [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance), Apache-2.0) |
| `chrome-extensions` | Building and publishing Manifest V3 Chrome extensions (vendored from the same upstream) |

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
`~/.gemini/config/plugins/ignyte/` with a copy of the skills and `rules/AGENTS.md`.
Antigravity on Windows does not load skills through links, so the plugin holds a copy.
The script says when it skips an agent that is not installed.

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
| Antigravity | The script, which copies the skills and `AGENTS.md` into the Gemini plugin. |

When `shared/instructions/AGENTS.md` changes, copy it again to
`%USERPROFILE%\.claude\CLAUDE.md` and `%USERPROFILE%\.codex\AGENTS.md`. The script leaves
those files alone, because they can hold your own local additions. Keep those additions
when you copy.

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
