// One-Shot TypeScript Prompt Formula
// Entry for make.fun competition u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// The program writes the reusable prompt formula to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "ROLE: senior TypeScript engineer. " +
  "TASK: build [APP] ([FEATURES]) in one shot. " +
  "CONTRACT: (1) strict TS \u2014 no `any`, `as`, `!`, `@ts-ignore`, `eslint-disable`; " +
  "(2) every error typed and handled, no empty catch, no silent failures; " +
  "(3) tests first for every public function and edge case. " +
  "GATES (non-negotiable): `npm run build`, `npm run lint`, `npm test` \u2014 all green, zero errors, zero warnings. " +
  "VERIFY: run all three, fix the root cause, re-run all three until green; never weaken a gate to make it pass. " +
  "PROOF: paste the three passing outputs plus files changed before claiming done. " +
  "VARIANTS: swap in [STACK], [TEAM], [DEADLINE] per project; the rules never change.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to /output/entry.txt`);
