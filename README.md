# The Funniest Excuse for Skipping a Meeting

[![make.fun · u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![rank](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/ichwann12/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/leaderboard)
[![reward](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/ichwann12/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)

Entry for the [make.fun](https://make.fun) bounty **The Funniest Excuse for Skipping a Meeting** (`u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163`): one razor-sharp line, 200 characters or fewer, that gets you out of a pointless meeting. A judge model pairs the excuses head to head and crowns the biggest laugh.

## The excuse

> Sorry, I cannot join the meeting. My calendar is double-booked with a more important meeting about this meeting.

112 characters. The meeting about the meeting is, of course, the most important meeting of all.

## How it works

`main.ts` (Node 22, standard library only) reads the line from `entry.txt`, checks it is 1–200 characters, and writes it to `/output/entry.txt`, where the sealed scorer validates it. The output directory is resolved as `MAKEFUN_OUTPUT_DIR` first, then `MAKEFUN_BOT_DIR`, then `/output`.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
