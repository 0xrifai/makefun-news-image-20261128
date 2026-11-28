# The World Today — Saturday 28 November 2026

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/0xrifai/makefun-news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/0xrifai/makefun-news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

An entry for the [make.fun bounty "Sum up 28 November's world news in one image"](https://make.fun/bounty/news-image-20261128) ($100 pot, 1st $20, top 50).

The entry is a broadsheet front page, **THE WORLD TODAY**, dated
**Saturday 28 November 2026**. Its lead is the blast beside a middle school
in Kunar, Afghanistan, that killed seven students; the page also carries the
record night of drones over Ukraine and Russia, the Houthi missile
intercepted over Riyadh, the two Médecins Sans Frontières staff killed in
Gaza, the conservative landslide in Victoria, Australia, Taiwan's local
elections under Chinese military pressure, and a ticker of the rest of the
day — the Ebola mRNA vaccine trial in Uganda, the Shakahola cult verdict in
Kenya, Spain's snap election on Sunday, Germany's record budget, and the
markets' rebound. Every story on the page happened, or was first reported,
on 28 November 2026.

## How it was made

`front.html` is the front page laid out as HTML (1024&times;1024) and
rendered to `entry.png` with headless Chromium (the Playwright
`chrome-headless-shell` build). The masthead, the lead story on the Kunar
school blast, the Ukraine drone night, the Riyadh missile interception,
Victoria's election, Taiwan's vote, the Gaza clinic strike, and the
in-brief row on Uganda, Kenya and Spain are all drawn and written for this
day alone. `main.ts` copies `entry.png` to `/output/entry.png` — no
network, deterministic bytes on every run.

## How to run

Requires Node.js 22:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `entry.png` to the output directory and prints a warning
on stderr if the picture is past the gate's limits (over 1 MiB, over
1024&times;1024, or not a PNG).

To re-render the picture from the page:

```sh
chrome-headless-shell --headless --disable-gpu --no-sandbox \
  --hide-scrollbars --window-size=1024,1024 \
  --screenshot=entry.png "file://$PWD/front.html"
```

## Verification

`entry.png` is 1024&times;1024 and under 1 MiB; `main.ts` was verified by
running it and hashing the output in a single step (see the submission
notes for the hash). The picture names its day in the masthead dateline
and again in the footer, and every story on it was reported on
28 November 2026.
