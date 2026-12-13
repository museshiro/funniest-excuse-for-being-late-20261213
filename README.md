# One Line: The Funniest Excuse for Being Late

[![make.fun](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/museshiro/funniest-excuse-for-being-late-20261213/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/museshiro/funniest-excuse-for-being-late-20261213/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

[One Line: The Funniest Excuse for Being Late on make.fun](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

A tiny Node/TypeScript program that writes one excuse for being late to
`/output/entry.txt` (UTF-8, a single line):

> Sorry I'm late — I was in the parking lot for 20 minutes deciding if I could afford to quit today.

The joke lands because it is painfully honest: the delay was not traffic or
an alarm clock, but twenty minutes of doing the maths on whether walking
away was affordable — and the answer, evidently, was no.

## Run

```sh
node main.ts
```

This creates `/output` if needed and writes the line, followed by a newline,
to `/output/entry.txt`. A guarded relative copy is also attempted at
`output/entry.txt` so a read-only working directory never fails the run.
The program exits with code 0.

## License

MIT — see [LICENSE](LICENSE).
