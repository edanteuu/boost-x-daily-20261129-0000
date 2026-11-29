# Boost make.fun's newest posts on X — entry for @edanteuu

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/edanteuu/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/edanteuu/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Bounty: [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-0000) (`boost-x-daily-20261129-0000`) — $100 total, top 50 paid. Deadline **Sat 29 Nov 2026 13:00 WIB (06:00 UTC)**.
Score = 2 points per repost + 2 per quote + 1 per like across your posts.

## What this repo is

`main.ts` (Node 22, stdlib only) copies `POSTS.json` from the repo root to
`/output/POSTS.json`. That is all the program does — the posts themselves are
the entry.

## The 4 posts (all quotes from @URSAprotocol, one per pool post)

Pool floor post: https://x.com/makefunai/status/2126464138864152907

| # | @makefunai post quoted | Play code |
|---|------------------------|-----------|
| 1 | Floor post — deal finder bounty, $250 across 20 places (2,610 views, 21 likes, 61 quotes — the pool's most engaging post) | `makefun-blanket-highland-rug` |
| 2 | Frontrun, built with Claude Code, $10K+ MRR (912 views, 19 likes) | `makefun-gazebo-tugboat-bead` |
| 3 | Snag, built with Claude Code, $30K/month (745 views, 12 likes, 12 quotes) | `makefun-bugle-sardine-cinema` |
| 4 | Token launch radar bounty (230 views, 8 quotes) | `makefun-chestnut-figurine-fennel` |

Full draft texts + posting steps: see `DRAFTS-FOR-USER.md`.

## Status

All 4 quote posts are published on X from @URSAprotocol and verified (each
quotes its intended @makefunai pool post, text matches the draft exactly).
`POSTS.json` holds their real addresses and the entry is submitted.

## Run it locally

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`. The
program also checks the list parses as JSON first, so a broken POSTS.json
fails loudly here instead of at the gate.

## Validation so far (29 Nov 2026, ~07:45 WIB)

- `main.ts` runs locally and copies POSTS.json byte-identically (exit 0).
- Kit `check`: license, entrypoint, snapshot, transcripts and authorship pass.
  Still open until submission: the 4 real post URLs in POSTS.json, the
  transcript usage rows (attached by the top-level agent when it re-bundles),
  and the at-submission checks (repo public, owner file, commit in repo).
