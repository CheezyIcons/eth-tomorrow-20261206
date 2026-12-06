// eth-tomorrow-20261206: one ETH close call for Monday 7 December 2026.
// The call, the case for it and the level that kills it are constants
// below; this script only prints them and writes them out as
// forecast.json and forecast.md. Deterministic, no network, Node 22 stdlib.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CLOSE_CALL_USD = 1415;
const KILL_LEVEL_USD = 1300;
const ANCHOR_USD = 1340;
const TARGET_DAY = "2026-12-07";
const ANCHOR_LINE =
  "ETH about $1,340 at 02:30 UTC on 6 Dec 2026 (CoinGlass $1,332.1 at 09:11 UTC+8; Binance 1,361.59 USDT at 02:25 UTC; 24h range $1,242.7-$1,424.3).";

const CASE_POINTS: string[] = [
  "Flush is done: about $600M of ETH futures liquidated in 24h, 92% of it longs (CoinGlass via CoinCentral/Coinotag), and 4 Dec printed a $1,300 low yet closed at $1,414 - buyers defended $1,300 the same day.",
  "The floor held twice: ETH sat above the $1,312 pivot into the morning of 6 Dec (Coinotag) after the 4 Dec wick, so $1,300-$1,312 is a tested shelf, not a guess.",
  "Oversold: RSI near 28, -19% in 7 days and trading below the lower Bollinger band at $1,459.30 (CoinCentral) - a relief bounce is the likeliest 24h move.",
  "No fresh trigger on Monday: the Fed meets 8-9 Dec, so 7 Dec has no new macro print to restart selling; the bounce is capped at the 5 Dec close because ETF outflows ran 11 straight days and rate-hike fear is still live.",
];

const KILL_LINE =
  "Wrong if ETH closes 7 Dec below $1,300 (the 4 Dec intraday low): the defended floor breaks and opens $1,243 (the 6 Dec 24h low), and the slide resumes into the Fed meeting.";

function die(note: string): never {
  console.error(`cannot publish forecast: ${note}`);
  process.exit(1);
}

// The call must be a sane, checkable number above its kill level, and the
// anchor price must still sit above that level, or the call would already
// be dead at the moment it was written.
if (!Number.isFinite(CLOSE_CALL_USD) || CLOSE_CALL_USD <= 0) die("close call is not a positive number");
if (!Number.isFinite(KILL_LEVEL_USD) || KILL_LEVEL_USD >= CLOSE_CALL_USD) die("kill level must sit below the close call");
if (CASE_POINTS.length < 2) die("the case needs at least two points");
if (ANCHOR_USD <= KILL_LEVEL_USD) die("anchor price must sit above the kill level");

const forecast = {
  asset: "ETH",
  target_date: TARGET_DAY,
  predicted_close_usd: CLOSE_CALL_USD,
  reference_price_usd: ANCHOR_USD,
  reference_time: "2026-12-06T02:30:00Z",
  invalidation_close_below_usd: KILL_LEVEL_USD,
  thesis: CASE_POINTS,
  invalidation: KILL_LINE,
  sources: [
    "CoinGlass ETH price page, 6 Dec 2026",
    "Finnhub Binance ETH/USDT daily candles, 6 Dec 2026",
    "Coinotag: ETH holds $1,312 pivot after 6% drop, 6 Dec 2026",
    "CoinCentral: ETH crashes to $1,300 as selling triggers liquidations, 5 Dec 2026",
    "The Weekly Investor: Ethereum falls 7% as $198M in longs get wiped, 3 Dec 2026",
    "CryptoTimes: ETH slips below $1,600, 3 Dec 2026",
  ],
};

const mdLines: string[] = [
  "# ETH forecast - close of Monday 7 December 2026",
  "",
  `Predicted close: **$${CLOSE_CALL_USD}**`,
  "",
  `Reference: ${ANCHOR_LINE}`,
  "",
  "## Thesis",
  "",
  ...CASE_POINTS.map((point, index) => `${index + 1}. ${point}`),
  "",
  "## Invalidation",
  "",
  KILL_LINE,
  "",
];

const markdown = mdLines.join("\n");
const jsonText = `${JSON.stringify(forecast, null, 2)}\n`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const jsonPath = join(outDir, "forecast.json");
const mdPath = join(outDir, "forecast.md");
writeFileSync(jsonPath, jsonText, "utf8");
writeFileSync(mdPath, markdown, "utf8");
chmodSync(jsonPath, 0o644);
chmodSync(mdPath, 0o644);
console.log(markdown);
console.log(`wrote ${jsonPath} and ${mdPath}`);
