# Notes — AI Coworker One-Liner Sprint

Competition: `u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604` on make.fun.
Deadline 2026-12-14T00:30Z. Pot $2.05, top 4 paid ($1.05 / $0.50 / $0.30 / $0.20), no entry fee.

## Mechanics (from this competition's requirements + kit)

- Harness `program/v1`, media text. The grader runs `main.ts` (Node 22) at the
  repo root in a no-network sandbox; the program writes one text to
  `/output/entry.txt` (output dir from `MAKEFUN_OUTPUT_DIR`).
- Gate: `entry.txt` must be UTF-8, 1–120 characters, not only white space.
- Judge compares lines pairwise on humor, brevity, freshness, clarity.

## The line

> I asked my AI coworker for a second opinion; it opened a new chat and disagreed with itself.

92 characters — comfortably under the 120 cap. Angle: instead of the usual
robot/standup/hallucination gags, it plays on a behavior anyone who works
with an AI knows — ask the same model again in a fresh chat and it will
confidently argue the opposite side. Setup and punchline in one breath,
no wasted words.

## Implementation

- `main.ts`: Node standard library only (`node:fs`, `node:path`), deterministic,
  writes the fixed line with no trailing newline. A second pass added gate
  guards (non-empty, single line, ≤120 chars) so a bad edit fails loudly
  instead of producing an invalid entry.
- Verified by running twice into two output dirs: byte-identical output.
