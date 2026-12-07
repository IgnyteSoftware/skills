---
name: repo-setup
description: Use when creating a new repository, starting the real build of a new app or service, or setting up, repairing, or auditing a repository against the Ignyte templates.
---

# Repository setup

The standards live in IgnyteSoftware/templates; read them from a checkout every time,
not from memory, because they change. Use the templates checkout you're in, if any. Otherwise use
`~/.ignyte/templates`: clone it with `gh repo
clone` if it's missing, or check that `origin` is IgnyteSoftware/templates and
`main` is clean, then `pull --ff-only origin main` and confirm `HEAD` equals
`origin/main`. Don't edit that cache; a local edit stops the next pull. If a check fails, report it and ask before
resetting; if you can't get the templates, stop.

Setup adopts the templates. Creating a new repository, or starting the real build of
a new app or service, is setup: do it before the first code, so the app isn't
retrofitted. A throwaway prototype isn't. Repair fixes what's broken and nothing
more; one failing CI job doesn't authorize a migration. Audit only reports. Find every
stack from manifests, lock files, build files and workflows, say which mode and stacks you see,
and ask one grouped question for what the repo can't tell you.

For an app or service, settle
`.ignyte/profile.json` first (see `docs/app-profile.md`); the user decides each extra,
and an audit just reports it missing. Then read `repos/catalog.json`, `README.md`,
`repos/base/README.md` and only the guidance that applies:

- .NET: [references/dotnet.md](references/dotnet.md).
- ASP.NET Core web app: `docs/web-app-standards.md`. Ask before moving code into
  modules.
- IIS on IGNYTESERVER2 or IGNYTESERVER3: the `iis-deploy` layer and its runbook. Ask
  before switching schema tooling to DbUp, and list the server steps for an
  administrator rather than reporting them done.
- Payments: the payments module in `docs/web-app-standards.md`. An audit reports a
  repo that uses Stripe without its skills, or that enables Stripe's plugin.
- Email or SMS through Ignyte Hub: the app reads its key from `Hub:Notifications:ApiKey`
  and sends `X-Ignyte-Environment` set to its hosting environment's name, such as
  `IHostEnvironment.EnvironmentName`, on every send, so a production key used anywhere
  else captures instead of sending. An empty or missing header sends Live. Create staging
  installs staging's key; an admin issues production's and sets it on the server. A
  developer runs `ignyte dev-key <app>` in the app's project folder, which writes a
  key for their machine to user secrets. Keys never go in the repository or in
  appsettings. An audit reports an app that reads another setting, sends the header
  empty, fixed or not at all, or keeps a key in either place.
- A stack with no catalog layer: say so, keep its tooling, and ask before choosing new
  tools.

Merge layers in catalog order, keeping app content, approved exceptions and project
values. Keep existing changelog history and move other release notes into
`CHANGELOG.md`. Never weaken build policy or hide diagnostics to get a green build.
Report GitHub settings that drift from the base README, change them only if
authorized, and confirm a control such as rulesets exists on our free private plan
before relying on it.

For setup or repair, run the build, format and tests: for .NET, meet its reference's
completion criteria; for a repair, run the checks that cover the fix. Report the mode,
stacks, changed files, commands, results and open decisions. A local pass doesn't
prove CI passes.
