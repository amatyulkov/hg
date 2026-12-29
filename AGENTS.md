<!-- BEGIN:hg-port-convention -->

## hg Port Convention

The `hg` app must always run on a port that **starts with `30` and ends with `1`**.
Valid ports follow the pattern `30?1` — e.g. `3001`, `3011`, `3021`, `3031`, and so on.
The current port is **3001**. Keep all port references (dev scripts, test `baseURL`,
Playwright `webServer` URL, and any hard-coded test URLs) in sync with this convention.

<!-- END:hg-port-convention -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
