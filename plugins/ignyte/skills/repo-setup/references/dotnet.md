# .NET setup

The .NET layer's policy is in the templates checkout. All paths below are relative to its root. Read the referenced files for the current policy instead of working from memory.

Authoritative references:

- `repos/catalog.json` — layer list, copy order, and which files the dotnet layer overwrites.
- `repos/dotnet/README.md` — resulting structure and the setup steps for a new repository.
- `repos/dotnet/docs/decisions.md` — the policy: naming, SDK pinning, analyzers, package management, and the exception process. Consult it before relaxing anything.

## Branch: initialize a new repository

1. Copy the layers in `catalog.json` order (base, then dotnet) into the target repository root. Add a layer marked `optional`, such as `iis-deploy`, only when its notes apply. The dotnet layer's `overwrites` list names the base files it replaces. For an app or service, its `.ignyte/profile.json` decides which optional layers apply; see `docs/app-profile.md`.
2. Follow the numbered setup steps in `repos/dotnet/README.md`: project naming (`Ignyte.<Product>.<Component>`), central package versions, lock file, workflow placeholders, CODEOWNERS.

## Branch: upgrade an existing repository

1. Diff each template policy file against the target repository's version: `.editorconfig`, `Directory.Build.props`, `Directory.Build.targets`, `Directory.Packages.props`, `global.json`, `nuget.config`, and the `.github/` workflows and dependabot config.
2. Adopt the template version of each, re-applying only the repository's project-specific values (solution path, SDK version if a deliberate divergence is documented). Existing local deviations from policy are not project-specific values — remove them or route them through the exception process in `decisions.md`.
   - Keep `ci.yml` triggers that other workflows depend on. First search `.github/workflows/` for `uses: ./.github/workflows/ci.yml`. Keep `workflow_call`, `merge_group`, and `workflow_dispatch` when the repository uses them.
   - Keep extra CI jobs and steps, Dependabot ecosystems, trusted signers, and package sources that the repository needs.
   - Other workflows that install .NET should use `global-json-file: global.json` instead of a fixed `dotnet-version`, so they get the same SDK as CI. Drop `--locked-mode` from their restore steps too.
3. Delete what the template no longer ships: `build/Validate-Ignyte*.ps1`, `.github/workflows/repository.yml`, `.github/workflows/sonar.yml`, the `dotnet-sonarscanner` tool in `.config/dotnet-tools.json`, Sonar scanner properties (`EnableSonarAnalyzers`, `IgnyteSonarAnalysis`), and `ci.yml` steps that call them. Do this in the same change as the new `Directory.Build.props`, or the old policy validator rejects its `NoWarn`.
4. Move any `Version` attributes on `PackageReference` items into `Directory.Packages.props`, delete and regenerate `packages.lock.json`, and commit it.
5. Project-level `NoWarn`, `WarningsNotAsErrors`, or analyzer opt-outs found during the diff are policy violations, not local customizations. Flag each to the user with the `decisions.md` exception requirements. The `CS1591` opt-in in `decisions.md` removes a suppression; do not flag it.
6. If the repository did not already set `GenerateDocumentationFile`, expect `CS1572`, `CS1573`, `CS1574`, and `CS1587` errors on the first build. Fix each comment. Do not suppress them.

## Completion criterion

No scripts check the policy. You check it. Setup or upgrade is done when:

- The `ci.yml` steps pass from the target repository's root: restore, `dotnet format --verify-no-changes --severity error`, Release build with zero warnings, and tests.
- No placeholder remains: `Ignyte.Product.slnx` in `ci.yml` and the CODEOWNERS team. Use real values.
- Every project follows `Ignyte.<Product>.<Component>`, and the solution is `Ignyte.<Product>.slnx` at the root.
- Every file and directory listed in `repos/base/README.md` exists, with `CODEOWNERS.example` renamed to `CODEOWNERS`.
- No project file, `.props`, or `.targets` file adds `NoWarn`, `WarningsNotAsErrors`, or `NuGetAuditSuppress` without a `decisions.md` exception. The documented `CS1591` opt-in is allowed.

Report each gap you find. Do not hide one by weakening the build policy.
