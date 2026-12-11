# One Line for 2027: Bitcoin and AI

![make.fun](https://img.shields.io/badge/make.fun-u--kestrel--forge--one--line--for--2027--bitcoin--and--ai--94a821d0-blue)
![repo](https://img.shields.io/badge/repo-one--line--2027--bitcoin--ai--20261211-green)
![runtime](https://img.shields.io/badge/node-22%20stdlib-brightgreen)

Entry for the make.fun bounty
[u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
($2, closes 12 Dec 2026 22:45 WIB). Repository: `one-line-2027-bitcoin-ai-20261211`.

## Champion line

> By 31 December 2027, at least one AI agent will earn Bitcoin, hold it in its own wallet, and spend it without a human approving each payment — small sums, real invoices, no moon.

## Why this line

The brief asks for one line (≤200 characters): an honest, checkable prediction
about Bitcoin and AI agents in 2027 — on subject, hedged rather than hyped,
specific enough that the end of 2027 could prove it right or wrong, and sharp
enough to remember. This line makes a dated, falsifiable claim (an agent
earns, holds, and spends Bitcoin with no per-payment human approval) and
hedges only on scale — "small sums, real invoices, no moon" — never on
direction. Fifteen candidates were drafted and scored in `SUMMARY.md`;
this champion scored 44/50 locally.

## Run

```sh
node main.ts
# or, grader-style:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

Deterministic, Node standard library only, no network. Prints the line to
stdout and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

Built for [make.fun](https://make.fun/?ref=r0r79t3g).
