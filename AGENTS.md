# Current project goal

Hit **$100/mo** from AI Apply affiliate clicks on [buildsaudi.co](https://buildsaudi.co). North star is **25 `ai_apply_clicked` per day**. BuildSaudi is a curated Saudi company directory that sends job seekers to real careers pages; newsletter signups are the secondary KPI. Distribution comes before new features.

# AGENTS.md: BuildSaudi

Guidance for any AI model or developer continuing this project. Written 2026-12-31 when projects were consolidated into ~/Projects.

## Location

- Current path: ~/Projects/active/buildsaudi
- Previous path: ~/Projects/buildsaudi (moved 2026-12-31 into active; earlier path ~/Documents/Desktop items/Projects/buildsaudi)
- Move log: ~/Projects/_MOVE_LOG.tsv, undo: ~/Projects/_undo_move.sh

## What it is

Curated Saudi startup directory at buildsaudi.co. Company directory for job seekers that points to real careers pages. Revenue goal: AI Apply affiliate clicks; secondary: newsletter signups.

## Status

Active product, last commit 2026-08-31. Newest file 2026-09-05.
- Uncommitted changes: 40 entries

## Stack

Next.js (see package.json), Vercel, env in .env.local.

## Install, run, test

Commands:

    npm install
    npm run dev

## Key files and dirs

- .claude/
- .cursor/
- .cursorrules
- .env.local
- .firecrawl/
- .git/
- .github/
- .gitignore
- .next/
- .vercel/
- CLAUDE.md
- CURSOR-ADD-COMPANY.md
- CURSOR-CLEANUP.md
- CURSOR-LOGOS.md
- CURSOR-UPDATE.md
- LAUNCH.md
- README.md
- app/
- ats-all-valid-boards.json
- ats-discovery-results.json
- buildlist/
- buildsaudilogos/
- components/
- components.json
- digest-jobs.json
- digest-output.html
- digest-run-latest.log
- digest-run.log
- digest-run.pid
- docs/
- email-scraper-output.csv
- hooks/
- instrumentation-client.ts
- lib/
- next-env.d.ts
- next.config.mjs
- node_modules/
- package-lock.json
- package.json
- postcss.config.mjs
- public/
- research/
- scripts/
- styles/
- test-bg.txt
- tsconfig.json
- tsconfig.tsbuildinfo

## Git

- Remote: https://github.com/abidalista/buildsaudi.git
- Branch: main
- Recent commits:
- 2026-08-31 14:41:47 +0200 Route Substack calls through a Vercel proxy
- 2026-08-31 14:14:19 +0200 Add temporary egress probe for Substack IP blocking
- 2026-08-31 14:12:26 +0200 Send a browser User-Agent to Substack
- 2026-08-31 13:35:24 +0200 Run weekly digest on GitHub Actions
- 2026-08-17 19:02:05 +0200 Add Cycls to the company directory.
- 2026-08-09 21:49:06 +0200 Redirect dead company pages instead of 404ing
- 2026-08-05 17:11:07 +0200 Ship AEO P0: remove PromptWatch script, quotable homepage, enrich hubs.
- 2026-08-05 12:28:29 +0200 Add RIME to the company directory.
- 2026-08-05 12:12:16 +0200 Complete PromptWatch trial extract with Agent Chat A4–A7.
- 2026-08-05 11:10:55 +0200 Capture PromptWatch trial dump and 30-day AEO plan.

## Environment files (names only, never commit or print values)

- .env.local

## Known open TODOs

- none found in README/plan files

## Next steps to continue

- Read README.md, LAUNCH.md and CLAUDE.md
- Check git status for uncommitted work

Read docs/saudization-contrarian-angles.md as reference before executing.
