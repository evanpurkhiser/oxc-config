# Shared Oxc rule rollout

Start a shared rule rollout only when Evan explicitly requests it.
For an added, removed, or changed rule,
carry the published version through every personal repo
that consumes the config, including repos that only need a dependency update.

## Check the impact and publish

1. Run `prek run --all-files` and `pnpm test` on the config change.
   Add focused rule tests for custom behavior or autofixes.
   For a new or stricter rule,
   scan the relevant tracked TypeScript files in personal repos
   for the changed rule before merging.
   Record the number of findings and check representative fixes.
   If the rule needs broad manual refactors,
   open targeted cleanup PRs ahead of enforcement.
2. Commit and push the config branch, open a PR against `main`,
   and follow it through review, CI, and merge.
   The `publish` workflow on `main` runs checks, creates a minor version bump,
   and publishes to npm.
   Watch the run for the merged commit and confirm the exact version from
   that run is available.
   Set `version` to the published version before running this check.

   ```bash
   npm view "@evanpurkhiser/oxc-config@$version" version --registry https://registry.npmjs.org
   ```

## Find and upgrade consumers

1. Inventory Evan's personal repos checked out in `~/workspace`.
   Fetch each remote's default branch and look there for `oxlint.config.*`
   and references to `@evanpurkhiser/oxc-config` in tracked configs
   and package manifests.
   Check workspace packages as well as repo roots.
   Deduplicate renamed or duplicate checkouts by GitHub repository identity.
   Record projects that use a local config without the package
   if they were included in the impact scan.
2. Create one rollout branch
   and worktree per consumer from the freshly fetched remote default branch,
   usually `origin/main`.
   Record the repo, worktree path, branch,
   and starting SHA so the rollout can be resumed and cleaned up.
3. In each worktree, use the repo's package manager to upgrade the shared config
   to the published version.
   Update the appropriate manifests and lockfile,
   preserving the repo's version range convention.
   If a release-age policy blocks installation,
   retry after the cutoff with the policy in place.
4. Run the repo's lint command and apply the relevant autofixes.
   Review them and fix remaining findings by hand while preserving behavior.
   Run the repo's normal lint, format, type, and test checks as applicable.
   Compare existing failures against the fetched base.
   Review the whole diff for unrelated lockfile churn and source edits
   before committing.

## Open and monitor downstream PRs

1. Commit and push each rollout branch,
   then open one PR per consumer against its default branch.
   Record the PR URL, version, and fixes in the rollout log.
   Use Linear review links when sharing the PRs.
2. Follow CI and review on each PR.
   Address rollout failures and recheck the latest revision after each update.
   Track every consumer until its PR merges
   or an explicit exception is recorded.

## Clean up after merge

1. Verify the PR is merged in GitHub, including squash merges.
   Fetch the default branch and sync each primary checkout that is clean
   and tracking it.
   Leave active branches and local changes in place,
   and flag checkouts that still need syncing.
2. Check each tracked worktree for local edits, untracked files, and active use.
   Confirm its tip matches the merged PR's final head
   before removing it with `git worktree remove`.
   If ignored files block removal,
   inspect them and clear only regenerable artifacts.
   Delete the rollout branch
   after confirming it has no work beyond the merged PR.
3. Report the published version, merged PRs, fixes, and any pending checks,
   checkout syncs, or worktrees that need attention.
