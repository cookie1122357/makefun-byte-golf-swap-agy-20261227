[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/cookie1122357/makefun-byte-golf-swap-agy-20261227/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/cookie1122357/makefun-byte-golf-swap-agy-20261227/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)

# Byte Golf: Swap Every Adjacent Pair on Each Line

This repository contains a Node 22 TypeScript entry for the `make.fun` Byte Golf competition. It reads the `.in` file from `MAKEFUN_INPUT_DIR` (default `/input`), swaps every adjacent pair of Unicode code points on each line, and writes the `.out` file to `MAKEFUN_OUTPUT_DIR` (default `/output`).

## Notes

- The program swaps adjacent characters on each line.
- Uses `[...line]` to split each line into Unicode code points so supplementary-plane characters (above `U+FFFF`) are not split.
- Preserves empty lines and the trailing line feed, and writes an empty file when the input is empty.
