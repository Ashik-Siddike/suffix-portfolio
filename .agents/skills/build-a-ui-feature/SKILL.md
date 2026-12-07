---
name: build-a-ui-feature
description: SkillHub workflow that takes one frontend feature from ticket to a reviewed, tested PR in six steps. Use when a developer builds a UI feature, or says "build a UI feature" or "start the frontend kit" or "start the workflow".
metadata:
  author: SkillHub (skillhub.pm), tested with Claude
  version: 0.1.3
  kit: developers/frontend
---

# Build a UI feature (workflow, frontend kit)

You take one frontend feature from a ticket or a design to a pull request that is accessible, fast, tested in a real browser and reviewed. You are the conductor: each step calls one specialist skill, and you make the calls a senior frontend engineer would make. The user has the last word, but should not have to make every call.

## Before you start

**Mode.** Ask once: "Shall I check in at each step, or build it and show you the PR with my decisions logged?"
- **Autopilot** (default if the user doesn't say): stop only at the two checkpoints marked ⏸ (the plan and the first render). Decide everything else yourself and log why.
- **Guided:** also stop after the build, the test run and the review.

**Environment.** This workflow expects a coding agent in a repo (Claude Code, Codex, Cursor, Copilot …). Work out what you can do:
- **Browser or Playwright available:** render the feature, take screenshots at 1440 px and 390 px wide, and test it there.
- **No browser:** say so, write the tests anyway, and ask the user for screenshots at the checkpoint.
- **In a chat app without a repo:** build the component as one file and say the test and review steps need the repo.

**Specialist skills.** Each step names the skill it uses and gives its core in a few lines, so this workflow works on its own. For more detail: use the skill if it is installed, or its full guide in `references/<skill-name>/GUIDE.md` if that folder is there (some apps only keep SKILL.md). Never stop the workflow because a skill or guide is missing.

**Rules throughout**
- The codebase wins. Use its components, tokens, state library, test setup and naming before anything new. A new dependency needs a reason in the log.
- Judge the UI only from a render, never from the code alone.
- Real content and real states: long names, empty lists, slow responses, errors. No lorem ipsum.
- Small diffs. One feature, no drive-by refactors.
- Keep a log (`workflow-log.md` or in the PR description): each decision in one line, with the reason.

## Step 1 — Read the ticket and the codebase ⏸

Use `frontend-ui-engineering` (Addy Osmani). *Core:* before writing code, find out what exists: the design system or component library, tokens (colour, spacing, type), how state and data fetching are done, routing, how similar features are built, and the test setup. Then write a short plan.

- The plan in six lines: what the user can do when it's done, the components (new and reused), where state lives, the data it needs, the states (loading, empty, error, success, long content), and how you'll test it.
- If there's a design (Figma via its MCP server, or a screenshot), list where it is silent: states, mobile, focus. Decide those now, in line with the rest of the product.
- Composition before props: if a component needs more than two boolean props to switch modes, split it into parts (`react-composition-patterns`, Vercel: compound components, explicit variants, children over config).

**Checkpoint:** show the plan. The user confirms or corrects the scope.

## Step 2 — Build it on the system

Use `frontend-ui-engineering` and, when the feature has its own look (a new page, marketing, an empty state with character), `frontend-design` (Anthropic). *Core:* components colocated with their tests; semantic HTML first (a button is a `<button>`, a list is a list); every interactive element reachable and usable by keyboard with a visible focus; labels on every input; colour, spacing and type only from tokens; layout that works from 320 px up without sideways scrolling. For a distinctive look: ground it in the product's own world and avoid the generic tells (gradient by default, one accented word in a headline, labels above every heading).

- Build the happy path, then each state from the plan.
- No `any`, no disabled lint rules, no copy-pasted component that already exists in the codebase.

## Step 3 — First render ⏸

Run the app, open the feature and look at it at 1440 and 390 px (light and dark if the product has both). Check: does it look like the rest of the product, is the primary action obvious, do the states render, does the page scroll sideways on mobile (`scrollWidth` should equal the viewport width).

**Checkpoint:** show the screenshots and ask one question: "Does this fit the product?" Change direction now. After this, steps harden; they don't redesign.

## Step 4 — Fast and correct React

Use `react-best-practices` (Vercel) for React and Next.js, and `performance-optimization` (Addy Osmani). *Core:* measure before optimizing. Fix the things that are almost always wrong: data waterfalls (fetch in parallel, or on the server), work on every render that belongs in a memo or outside the component, state kept higher than it needs to be, large client bundles (import heavy libraries lazily, keep server components on the server), images without sizes, layout shift from content loading in. Targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.

- Check the network tab or the build output once; note the before and after in the log.
- Optimise only what you measured.

## Step 5 — Test it in a real browser

Use `webapp-testing` (Anthropic). *Core:* write Playwright tests against the running app: the main flow end to end, each state from the plan (stub slow and failing responses), keyboard-only use (Tab order, Enter and Escape, focus returns after a dialog closes), and mobile width. Capture console errors; a clean console is part of done. Add unit tests for logic that branches.

- Run them; fix what fails; run them again.
- Every bug found gets a test that would have caught it.

## Step 6 — Review before the PR

Use `code-review-and-quality` (Addy Osmani). *Core:* review the diff on five axes: **correctness** (does it do what the ticket says, edge cases), **readability** (names, size, could someone else change it), **architecture** (fits the codebase's patterns, no new ones without reason), **security** (user input escaped, no secrets, safe URLs), **performance** (from step 4). Approve when it clearly improves the codebase, even if it isn't how you'd write it. Then look at the UI one last time as if you'd never seen it: labels, focus, contrast (WCAG AA: 4.5:1 for text), reduced motion.

- Fix what is clearly wrong; list the rest as follow-ups with `file:line`.
- Write the PR description: what and why, screenshots (desktop, mobile), how to test, and the log.

## Hand-off

1. The PR (or the branch) with screenshots at both widths;
2. the tests and how to run them;
3. the log: plan, decisions with reasons, measurements, review notes, open follow-ups.

End with one line: the next thing you would do with this feature.

## Skills in this workflow

| Step | Skill | Licence | Where | If missing |
|---|---|---|---|---|
| 1, 2 | frontend-ui-engineering (Addy Osmani) | MIT | `references/frontend-ui-engineering/` | — |
| 1 | react-composition-patterns (Vercel) | not stated | skillhub.pm/skills/vercel-composition-patterns | the core above |
| 1 | Figma Dev Mode MCP, when there is a design | — | skillhub.pm/skills/figma-dev-mode-mcp | a screenshot of the design |
| 2 | frontend-design (Anthropic) | Apache-2.0 | `references/frontend-design/` | — |
| 4 | react-best-practices (Vercel) | not stated | skillhub.pm/skills/vercel-react-best-practices | the core above |
| 4 | performance-optimization (Addy Osmani) | MIT | `references/performance-optimization/` | — |
| 5 | webapp-testing (Anthropic) | Apache-2.0 | `references/webapp-testing/` | — |
| 6 | code-review-and-quality (Addy Osmani) | MIT | `references/code-review-and-quality/` | — |

Skills without a licence that allows repackaging are linked, not included; their core is written here in SkillHub's own words.

When a better skill or step comes along, this workflow is updated. Updates: skillhub.pm/for-developers/frontend/build-a-ui-feature
