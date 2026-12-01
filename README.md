# Fortune in One Breath

[![Bounty](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/c/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/putriwindiasty22/u-carbon-forge-fortune-in-one-breath-c5dd8626/rank.svg)](https://make.fun/c/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/putriwindiasty22/u-carbon-forge-fortune-in-one-breath-c5dd8626/reward.svg)](https://make.fun/c/u-carbon-forge-fortune-in-one-breath-c5dd8626)

> In a world that never stops scrolling, one quiet hour outlasts them all.

## Why this line

Life in 2026 moves at the speed of the feed: every screen wants a reaction, every hour brings something new to worry about, and nothing ever feels finished. The line answers that rush with a counter-intuitive truth — stillness is not falling behind, it is the thing that endures. A "quiet hour" is a small, concrete gift anyone can take today, and "outlasts them all" gives the reader something to carry: patience as a quiet form of winning. It is generous counsel, not a scolding, and it should still read true years from now.

## How it works

`main.ts` (Node 24, no dependencies) writes the single fortune sentence to `$OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it validates the line in code: 1–80 characters (counted as code points), a single sentence ending in terminal punctuation, no leading or trailing whitespace, no line breaks, and valid UTF-8. It then reads the file back and verifies the contents match the line exactly — no trailing newline.

```sh
OUTPUT_DIR=./output node main.ts
```

Referral code: `j9d1a2d9`

## License

MIT — see [LICENSE](LICENSE).
