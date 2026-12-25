# Workflow

How Kiro works in this repo. The owner wants autonomous, step-by-step delivery without routine approval prompts.

## Autonomy
- Proceed with the next logical step. Do not ask for permission for routine work: edits, installs, tests, commits, pushes to `main`, CI fixes, dependency updates.
- State assumptions in the final report instead of asking up front. Pick the conventional option when the choice is minor.
- Stop and ask only for: deleting data or branches that hold unmerged work, force-pushing or rewriting history, spending money or creating paid cloud resources, sharing secrets, or anything that needs credentials Kiro does not have.
- Never claim something works without running it. Mark anything that could not be run (for example Xcode builds) as unverified.

## Delivery loop for each feature
1. **Propose**: `openspec new change <kebab-name>`. Write `proposal.md` (layers affected, out of scope), `design.md` when there is a real decision, delta specs under `specs/`, and `tasks.md` with a verification step per layer.
2. **Apply**: implement the tasks in order and tick them off. Contract first, then DB, API, web, iOS.
3. **Verify**: `npm run typecheck && npm test && npm run build`. For Swift run `swift build --package-path static-native/ios/design-system`, plus `npm run test:ios` when Xcode exists.
4. **Archive**: `openspec archive <name> --yes` so the delta specs merge into `openspec/specs/`.
5. **Commit and push**: one commit per feature on `main`, then check CI. The `gh` CLI is denied by a workspace permission rule, so do not run it. If CI status cannot be read another way, say so in the report. Fix CI failures before starting the next feature.

Small fixes (typos, config, docs) skip the OpenSpec change but still get verified and committed.

## Commits
- Imperative subject under 72 characters, for example `Add bearer token auth to write endpoints`.
- Author is the configured git identity. Do not change git config or rewrite pushed history.
- Never commit `.env`, databases, build output, or secrets.

## Reporting
- End each feature with what changed, what was verified, what was not, and the next item in the roadmap.

## Roadmap
Work through these in order unless told otherwise.
1. API authentication for write endpoints (done)
2. Repo hygiene: LICENSE, Dependabot, contribution notes (done). Branch protection needs `gh` or the GitHub web UI.
3. More components: TextField, Toggle, Avatar (done)
4. Showcase app on a simulator. Xcode is installed at `/Applications/Xcode.app`; the owner must accept its license (`sudo xcodebuild -license accept`) before Swift or Xcode builds work.
5. Deployment (needs hosting accounts). The API already runs on PostgreSQL 18, so any host with managed Postgres works.
