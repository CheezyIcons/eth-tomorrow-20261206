# ETH Tomorrow — $1,415 close call for Monday 7 December 2026

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/CheezyIcons/eth-tomorrow-20261206/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/CheezyIcons/eth-tomorrow-20261206/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

One short ETH forecast for the next day: a price call, the thesis behind it,
and the level at which the idea is wrong.

## The call

**ETH closes Monday 7 December 2026 at $1,415** — a relief bounce back to
the 5 December close ($1,413), from about $1,340 at 02:30 UTC on 6 December
2026 (CoinGlass $1,332.1 at 09:11 UTC+8; Binance 1,361.59 USDT at 02:25 UTC;
24h range $1,242.7-$1,424.3).

## Thesis

1. Flush is done: about $600M of ETH futures liquidated in 24h, 92% of it
   longs, and 4 Dec printed a $1,300 low yet closed at $1,414 — buyers
   defended $1,300 the same day.
2. The floor held twice: ETH sat above the $1,312 pivot into the morning of
   6 Dec after the 4 Dec wick, so $1,300-$1,312 is a tested shelf, not a
   guess.
3. Oversold: RSI near 28, -19% in 7 days and trading below the lower
   Bollinger band at $1,459.30 — a relief bounce is the likeliest 24h move.
4. No fresh trigger on Monday: the Fed meets 8-9 Dec, so 7 Dec has no new
   macro print to restart selling; the bounce is capped at the 5 Dec close
   because ETF outflows ran 11 straight days and rate-hike fear is still
   live.

## Invalidation

Wrong if ETH closes 7 Dec below **$1,300** (the 4 Dec intraday low): the
defended floor breaks and opens $1,243 (the 6 Dec 24h low), and the slide
resumes into the Fed meeting.

## Sources (all checked 6 Dec 2026)

- CoinGlass ETH price page — $1,332.1 at 09:11 UTC+8, -4.28% 24h, -19.49% 7d.
- Finnhub Binance ETH/USDT daily candles — 3 Dec close $1,614.46; 4 Dec low
  $1,300, close $1,414.43; 5 Dec close $1,413.27.
- Coinotag, "ETH holds $1,312 pivot after 6% drop" — $69.95M ETF outflows on
  4 Dec, liquidations over $600M.
- CoinCentral, "ETH price crashes to $1,300" — two-day ETF outflows about
  $225M, ETH below the lower Bollinger band at $1,459.30.
- The Weekly Investor, "Ethereum falls 7% as $198M in longs get wiped" —
  RSI near 28, 11 straight days of ETF outflows, Fed decision 9 Dec.
- CryptoTimes, "ETH slips below $1,600" — Fed FOMC meets 8-9 Dec, Waller
  backs a 25bp hike.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` prints the forecast and writes `forecast.json` (the call in
machine-readable form) and `forecast.md` (the same call in words) into the
folder named by `MAKEFUN_OUTPUT_DIR` (or `/output` when that variable is
unset). It runs on Node 22, uses only the standard library, needs no
network, and produces the same files every time.

Built for the [ETH Tomorrow bounty on make.fun](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0).
