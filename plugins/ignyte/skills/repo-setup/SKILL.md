---
name: repo-setup
description: Creates Ignyte repositories and apps, and sets up, repairs or audits repositories against the Ignyte templates.
---

# Repository setup

The standards live in IgnyteSoftware/templates and change, so read them from a
checkout every time. Use the templates checkout you're in, if any. Otherwise use
`~/.ignyte/templates`: clone it with `gh repo clone` if it's missing, or check that
`origin` is IgnyteSoftware/templates and `main` is clean, then `pull --ff-only origin
main`. Don't edit that cache; a local edit stops the next pull. If a check fails,
report it and ask before resetting; if you can't get the templates, stop.

Setup adopts the templates, before the first code of a new repository or app. Repair
fixes what's broken and nothing more; one failing CI job doesn't authorize a
migration. Audit only reports. Find every stack from manifests, lock files, build files
and workflows, say which mode and stacks you see, and ask one grouped question for what
the repo can't tell you.

For an app or service, settle `.ignyte/profile.json` first (see `docs/app-profile.md`);
the user decides each extra. Then read `repos/catalog.json`, `README.md`,
`repos/base/README.md` and only the guidance that applies:

- .NET: [references/dotnet.md](references/dotnet.md). For audits compare only.
  Apply upgrade steps only within the requested repair or upgrade.
- ASP.NET Core web app: `docs/web-app-standards.md`. Ask before moving code into
  modules.
- IIS on IGNYTESERVER2 or IGNYTESERVER3: the `iis-deploy` layer and its runbook. Ask
  before switching schema tooling to DbUp, and list the server steps for an
  administrator rather than reporting them done.
- Payments: the payments module in `docs/web-app-standards.md`. An audit reports a
  repo that uses Stripe without its skills, or that enables Stripe's plugin.
- Email or SMS through Ignyte Hub: the app reads its key from `Hub:Notifications:ApiKey`
  and sends `X-Ignyte-Environment` with its hosting environment's name on every send;
  an empty or missing header sends Live. Keys never go in the repository or in
  appsettings; a developer runs `ignyte dev-key <app>` for a local key.
- A stack with no catalog layer: say so, keep its tooling, and ask before choosing new
  tools.

Merge layers in catalog order, keeping app content, approved exceptions and project
values. Never weaken build policy or hide diagnostics to get a green build. Report
GitHub settings that drift from the base README, change them only if authorized, and
confirm a control such as rulesets exists on our free private plan before relying on
it.

For setup or repair, run the build, format and tests, and for .NET meet its reference's
completion criteria. A local pass doesn't prove CI passes.
