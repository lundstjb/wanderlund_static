# Site agents

Four agents keep wanderlund.com fresh and healthy. They all run on GitHub
Actions, and the AI parts use the Claude subscription through Claude Code's
GitHub Action.

| Agent | When | What it does | Goes live |
|---|---|---|---|
| PR guard (`ci.yml`, `claude-review.yml`) | Every PR | Tests, build, placeholder check, then a Claude review against PRODUCT.md | n/a |
| Guides writer (`guides-writer.yml`) | Every other Monday | Drafts one guide from `docs/guides-backlog.md`, leaving `{{FILL: ...}}` for facts only you know | When you merge |
| Reviews refresher (`reviews-refresher.yml`) | 1st of the month | Updates review counts and averages from Hospitable; lists new 5-star reviews you could feature | Automatically, after tests and build pass |
| Visibility report (`visibility-report.yml`) | 3rd of the month | Broken links, Lighthouse scores, AI crawler visits, a search check, content ideas and upcoming events, filed as an issue | n/a |

Plus `claude.yml`: comment `@claude ...` on any issue or PR (only you, as the
repo owner, can do this) to have Claude make a change. Its main use is filling
placeholders in a draft guide.

## One-time setup

1. **Claude token and GitHub App.** Done December 2026 with
   `/install-github-app` (PR #11). The `CLAUDE_CODE_OAUTH_TOKEN` secret lasts a
   year: renew it each December with `claude setup-token` and paste the new
   value over the old secret.
2. **Hospitable token.** In my.hospitable.com, go to Apps, then API access, then
   Access tokens, then "+ Add new" (read-only if offered). Save it as the
   `HOSPITABLE_TOKEN` repo secret.
3. **Let workflows open PRs.** Settings, then Actions, then General: under
   "Workflow permissions", tick "Allow GitHub Actions to create and approve pull
   requests".
4. **Protect main (recommended).** Settings, then Branches: add a rule for
   `main` that requires the `checks` status check. Then turn on Settings,
   General, "Allow auto-merge". The reviews refresher works with or without
   this; with it, nothing reaches main without passing tests.
5. **AI crawler numbers (optional).** Create a Google Cloud service account in
   the `wanderlund-static-website` project with the Logs Viewer role, download a
   JSON key, and save it as the `GCP_SA_KEY` repo secret. Without it, the
   monthly report skips that section.

Test each agent once from the Actions tab with "Run workflow".

## Reviewing a guide draft

1. The PR lists every `{{FILL: ...}}` blank and the sources used. CI fails
   until all blanks are filled; that's deliberate.
2. Fill blanks by editing the file on GitHub, or comment on the PR, for example:
   `@claude Jackson Flat to Neyland is a 25 minute walk, and on game days
   guests park in the lot behind the building. Fill those in.`
3. When CI is green and the Claude review has nothing under "Must fix", merge.
   The Guides link appears in the site menu once the first guide is live.

To steer topics, edit `docs/guides-backlog.md`. Mark a topic `(next)` to have
it written first, or run the writer by hand with a topic.

## Notes

- PRs opened by the scheduled agents use GitHub's built-in token, which
  doesn't trigger other workflows, so each agent starts CI (and the review)
  on its branch itself.
- The writer skips a run while two of its drafts are already waiting.
- Scheduled agents share the subscription's usage limits with your own Claude
  use. At these schedules that's roughly three Claude runs a month plus one
  review per PR.
