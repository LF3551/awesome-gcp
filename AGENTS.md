# AGENTS.md

Instructions for AI coding agents working on **Awesome GCP**. Human contributors: see [contributing.md](contributing.md), which has the same rules.

This list collects Google Cloud tools, SDKs and services, maintained community tools and libraries, and learning material that is still accurate.

## Adding an entry

Most pull requests add one entry. A bot checks it and merges it automatically when every check passes, so follow these rules exactly:

**The change**
- Edit only `readme.md`. Add **exactly one line**; don't remove, reorder or reformat existing lines.
- One entry per pull request.

**The line**
```markdown
- [Name](https://example.com/) - Description.
```
- Put it under an existing `##` section that fits. Don't use these sections: **Contents**, **Use the data**, **Contributing**, **License**.
- Add the line **at the bottom of the category**, not in alphabetical order.

**The description**
- Say what the resource is or does, neutrally.
- 20 to 220 characters, starting with a capital letter and ending with a period.
- Don't start it with the entry's name.
- No promotional wording. These words fail the check: best (except "best practices"), #1, number one, ultimate, revolutionary, leading, amazing, awesome, powerful, easy, easiest, fastest, cheapest, world-class, game-changing, coupon, discount, free trial.
- No star counts, badges or emoji in the line.

**The link**
- A plain `https://` URL, with no tracking or affiliate parameters (`utm_*`, `ref`, `ref_src`, `aff`, `affiliate`, `via`, `fbclid`, `gclid`).
- The link must respond when requested. Prefer canonical URLs: official documentation or the project's own repository.
- The link must not already be in the list.
- No trailing whitespace on the line.

**The pull request**
- Its author's GitHub account must be at least 30 days old for the automatic merge.
- In the description, say what the entry is and why it fits.
- If the author of the pull request built the resource or works for its vendor, say so.
- If an AI agent prepared the pull request, say so too.

## Check before opening the pull request

```bash
npx awesome-lint
node --test .github/scripts/validate-pr.test.mjs
node .github/scripts/probe.mjs https://the-link.example/
```

## Don't

- `_site/` and `resources.json` are built by workflows and aren't in the repository. Don't add or edit them.
- Don't change workflows, scripts or other entries in the same pull request as a new entry.
- Don't add several entries or rewrite descriptions in bulk. Fixes to existing entries are welcome as separate pull requests and get a manual review.

## What happens next

The bot comments with a table of checks. If all pass, the pull request is merged within minutes and the entry appears on the searchable list. If something fails, the comment says what; fix it and push again, or wait for a manual review.
