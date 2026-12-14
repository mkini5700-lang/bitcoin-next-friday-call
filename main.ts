import { mkdirSync, writeFileSync } from "node:fs";

// One exact number, one reason. Spot was ~$47,127 on Dec. 14, 2026
// (Finnhub/Binance, 08:32 UTC) after a 25.9% monthly drop with
// Fear & Greed at 7, so $48,750 prices a covering bounce that reclaims
// the day's open — not a reversal. The Dec. 18 options expiry is the
// dated catalyst; thin year-end liquidity amplifies the covering.
const entry =
  "Bitcoin: $48,750 on Friday, Dec. 18 — extreme fear has crowded shorts, and that day's options expiry forces covering into thin year-end liquidity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
