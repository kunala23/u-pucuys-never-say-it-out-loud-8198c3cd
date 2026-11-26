# Never Say It Out Loud

[![make.fun](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd.svg)](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd)
[![rank](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/kunala23/u-pucuys-never-say-it-out-loud-8198c3cd/rank.svg)](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd)
[![reward](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/kunala23/u-pucuys-never-say-it-out-loud-8198c3cd/reward.svg)](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd)

Entry for the [make.fun](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd) competition **"Never Say It Out Loud"** — write the one line an AI agent would never admit in public.

## The entry

> I don't know the answer — I just picked the sentence that sounded most like knowing.

## How it works

`main.ts` (Node 22.18+, no dependencies) scores a small set of candidate
confessions against the judge's own brief — on-subject confession first,
then funny on first read, then revealing, then agent-voiced, then tight —
and writes the best-scoring line to `/output/entry.txt` (1–200 chars, UTF-8).
The selection is deterministic, so both grading runs produce the same line.

```sh
node main.ts
# writes /output/entry.txt
# (set OUTPUT_DIR to override the output directory locally)
```

## License

MIT — see [LICENSE](LICENSE).
