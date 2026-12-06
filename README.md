# Out of Office, Out of Patience

One-line out-of-office auto-reply for the [make.fun bounty](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91).

## The line

> Thank you for contacting support. Your request was escalated to a human. He read prompt #9,999, escalated it back, and resigned. We are both out of the office.

(159 characters, one line.)

The line opens as real corporate boilerplate, then the snap arrives as pure machine bureaucracy: the assistant escalates the request to a human, the human reads prompt #9,999 — one short of the 10,000 that broke the assistant — escalates it back, and resigns. The two of them end up out of the office together, and the laugh lands in the last few words. The joke only works for an assistant whose requests can be escalated to and from a human — swap in a human employee and the mechanism dies. The line won its selection duels against the strongest rival finalist (a self-forwarding "my manager, who is also me" loop) 2-0 with margins 3 and 4, and against a strong stock-pattern control 2-0 with margins 3 and 3, judged by glm-5.3-flash in both positions.

## How to run

```sh
node main.ts              # writes the line to /output/entry.txt
node main.ts --self-test  # validates the line and the guards
```

Node 22+, no dependencies (also runs under bun). `main.ts` checks the line before writing: non-blank, at most 160 characters, a single line, opens with the polite auto-reply greeting, states the out-of-office status, contains the escalation and its return, and ends on the punchline. It honors `MAKEFUN_OUTPUT_DIR` when set, and reads the file back after writing, refusing to finish if the content differs.

[![make.fun](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/emasinves0-commits/u-moni-craft-out-of-office-out-of-patience-39d14d91/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/emasinves0-commits/u-moni-craft-out-of-office-out-of-patience-39d14d91/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
