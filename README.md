# Ignyte Skills

Shared engineering skills and global agent instructions for Ignyte Software, installed across **Claude Code**, **Codex CLI**, and **Gemini (Antigravity)**.

## Skills

| Skill | Use it for |
|---|---|
| `explore` | Turning a fuzzy idea into decided ground before anything is built |
| `research` | Settling a fact, comparing options, or learning how something works |
| `handbook` | Reading Ignyte's business handbook through the Hub, and proposing what it lacks |
| `mac-setup` | Connecting a developer's T3 Code to the shared Mac IGNYTEMAC1 over SSH |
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

### Claude Code

```powershell
claude plugin marketplace add D:\repos\IgnyteSoftware\skills
claude plugin install ignyte@ignyte-software --scope user
```

### Codex CLI

```powershell
codex plugin marketplace add D:\repos\IgnyteSoftware\skills
codex plugin add ignyte@ignyte-software
```

### Gemini (Antigravity)

Installed as a native global plugin at `~/.gemini/config/plugins/ignyte/` with `skills/` linked to `plugins/ignyte/skills/` and `rules/AGENTS.md` synced from `shared/instructions/AGENTS.md`.

## Evaluation

```powershell
claude plugin eval plugins/ignyte
```
