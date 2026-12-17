# Libre-Inspired Kitchen Perfumery

[![Bounty](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![Rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/Nghyuu/libre-perfumery-entry-1/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)
[![Reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/Nghyuu/libre-perfumery-entry-1/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e)

A short, original DIY perfume recipe inspired by Libre's public notes
(lavender, mandarin, blackcurrant, petitgrain, orange blossom, jasmine,
musk, vanilla, cedar and ambergris), with every ingredient in grams for
one 30g bottle, simple mixing and maceration steps, and a patch-test
safety note. It is an inspired-by interpretation, not the original formula.

## Run

Requires Node.js 22 or newer.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/libre-out node main.ts
cat /tmp/libre-out/entry.txt
```

The program writes `entry.txt` (UTF-8, 1-800 characters) into the
directory named by `MAKEFUN_OUTPUT_DIR` and throws if it is unset.
