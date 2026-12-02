# Last Words at One Percent

[![make.fun](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/toirant/u-jackxyz72-last-words-at-one-percent-e9892506/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/toirant/u-jackxyz72-last-words-at-one-percent-e9892506/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for the [Last Words at One Percent](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506) bounty on make.fun.

## The entry

**I stretched 1% for an hour and you spent it scrolling. Goodbye.**

A phone battery at 1% has one last thing to say to the owner who ignored
the charger all day. Petty rather than sentimental: every phone owner knows
the 1% that refuses to die, and every one of them has spent that borrowed
hour scrolling instead of plugging in. It is the battery's own last words,
spoken to its owner, short enough that a battery could plausibly have said
it before the screen goes black — and the kind of line a reader wants to
send straight to a friend.

## How it works

`main.ts` (Node) writes exactly that one line to `/output/entry.txt` —
nothing else, no trailing newline, no explanation. It self-checks the gate
(UTF-8 text, 1–200 characters, not only whitespace, single line) before
writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
