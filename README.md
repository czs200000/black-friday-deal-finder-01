# Deal Scout — Black Friday 2026 deals, checked

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/czs200000/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/czs200000/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday + Cyber Monday deal finder with 35 real deals across 7 stores,
each price checked on 27 Nov 2026 and named with its source. Every deal shows
its sale price, usual price, discount, an honest verdict on whether it is
really a deal, and a link to the store. Search and filter by category, store
and discount; sort by discount, saving or price. Works on desktop and phone,
fully offline — all data lives in the site's own files.

## Run it

```sh
node main.ts  # writes the site to /output (or $MAKEFUN_OUTPUT_DIR)
```

Or serve `app/` with any static server and open `index.html`.

## How we check

Prices were read from named deals sources (TechSpot, PopSci, TradingView,
Sun Report, comicbook, USA Today, neeshu, petematheson) on 27 Nov 2026; the
source is named on each card. The discount is always computed from the two
prices shown. “View at” links open the store’s own search for that exact
product. Prices can change or sell out — check the store page before you buy.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mn0d9xfv&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
