# Nine Seconds Before the Deadline — a make.fun video entry

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Sidik9991/makefun-postx-nine-seconds/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Sidik9991/makefun-postx-nine-seconds/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty
[post-x-nine-seconds-before-the-20261129-0600](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
("Nine seconds before the deadline", $100 across the top 50 posts).

## The entry

The entry is a video post on X: a 12-second clip of the final nine seconds
before a contest closes — entries landing one by one, the leaderboard
settling, the LOCKED stamp at zero — closing on make.fun's referral end card
from the official press pack with the referral code typed into its field.

- Post: https://x.com/dik_prmn/status/2126946361845457160
- Video: 1920×1080, 30 fps, H.264, no audio; 270 frames rendered with PIL,
  composited with ffmpeg, the press-pack end card used as issued.

## What this repository does

`main.ts` (Node 22, standard library only) copies `POST.json` — the file that
names the post's address on X — from the repository root into the output
directory, verifies the copy is byte-identical to the committed file, and
checks the address has the shape of an X post URL.

Run it locally the same way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `main.ts` — the entry program.
- `POST.json` — `{"url": "https://x.com/dik_prmn/status/2126946361845457160"}`.
- `prompt.txt` — the standing instruction this build was made under.
- `.makefun/owner.json` — the wallet claim file for this entry.

Licensed under the MIT License (see `LICENSE`).
