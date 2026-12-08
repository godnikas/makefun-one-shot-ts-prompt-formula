# One-Shot TypeScript Prompt Formula

Entry for the make.fun bounty
`u-gabrieldo-one-shot-typescript-prompt-formula-7166b351` — "One-Shot TypeScript Prompt Formula".

`main.ts` writes a reusable prompt formula to `/output/entry.txt`: a developer
pastes it to an AI coding agent to ship a clean, zero-bug TypeScript app in a
single pass. The formula sets the agent's role, names strict typing,
error handling, tests, and build/lint gates as non-negotiable, requires a
verification loop with pasted proof before calling the app shipped, and stays
reusable across projects through `[APP]`, `[FEATURES]`, `[STACK]`, `[TEAM]`,
and `[DEADLINE]` placeholders.

Run: `node main.ts` (Node 22.18+).
