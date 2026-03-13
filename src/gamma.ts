import type { TickSize } from "@polymarket/clob-client";

export type OutcomeCandidate = {
  marketId: string;
  eventId: string;
  question: string;
  outcome: string;
  tokenId: string;
  askPrice: number;
  liquidity: number;
  tickSize: TickSize;
  negRisk: boolean;
};

type UnknownRecord = Record<string, unknown>;

function toNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const num = Number(value);
    if (Number.isFinite(num)) return num;
  }
  return null;
}

function toString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function parseJsonList(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  if (typeof value !== "string") return [];
  const raw = value.trim();
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getEventId(market: UnknownRecord): string {
  const direct = toString(market.eventId);
  if (direct) return direct;
  const events = market.events;
  if (!Array.isArray(events) || events.length === 0) return "";
  const first = events[0];
  if (!first || typeof first !== "object") return "";
  return toString((first as UnknownRecord).id);
}

function normalizeTickSize(value: number): TickSize {
  if (value >= 0.1) return "0.1";
  if (value >= 0.01) return "0.01";
  if (value >= 0.001) return "0.001";
  return "0.0001";
}

function getTickSize(market: UnknownRecord): TickSize {
  const candidates = [
    market.orderPriceMinTickSize,
    market.tickSize,
    market.minimum_tick_size,
    market.price_tick_size
  ];
  for (const value of candidates) {
    const asNumber = toNumber(value);
    if (asNumber !== null && asNumber > 0) return normalizeTickSize(asNumber);
  }
  return "0.001";
}

function getNegRisk(market: UnknownRecord): boolean {
  const value = market.negRisk;
  return typeof value === "boolean" ? value : false;
}

export async function fetchMarketsPage(
  gammaHost: string,
  pageSize: number,
  page: number
): Promise<UnknownRecord[]> {
  const offset = page * pageSize;
  const url = new URL("/markets", gammaHost);
  url.searchParams.set("limit", String(pageSize));
  url.searchParams.set("offset", String(offset));
  url.searchParams.set("active", "true");
  url.searchParams.set("closed", "false");
  url.searchParams.set("archived", "false");

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json"
    }
  });
  if (!response.ok) {
    throw new Error(`Gamma API error: ${response.status} ${response.statusText}`);
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) return [];
  return payload.filter((item): item is UnknownRecord => typeof item === "object" && item !== null);
}

export async function fetchMarkets(
  gammaHost: string,
  pageSize: number,
  pages: number
): Promise<UnknownRecord[]> {
  const all: UnknownRecord[] = [];
  for (let page = 0; page < pages; page += 1) {
    const batch = await fetchMarketsPage(gammaHost, pageSize, page);
    if (batch.length === 0) break;
    all.push(...batch);
    if (batch.length < pageSize) break;
  }
  return all;
}

export function extractCandidates(
  markets: UnknownRecord[],
  minPrice: number,
  maxPrice: number,
  minLiquidity: number
): OutcomeCandidate[] {
  const candidates: OutcomeCandidate[] = [];

  for (const market of markets) {
    const enabled = market.enableOrderBook;
    if (enabled === false) continue;

    const liquidity =
      toNumber(market.liquidityNum) ?? toNumber(market.liquidity) ?? 0;
    if (liquidity < minLiquidity) continue;

    const outcomes = parseJsonList(market.outcomes);
    const tokenIds = parseJsonList(market.clobTokenIds);
    const prices = parseJsonList(market.outcomePrices);
    if (outcomes.length === 0 || tokenIds.length === 0 || outcomes.length !== tokenIds.length) {
      continue;
    }

    const question = toString(market.question);
    const marketId = toString(market.id);
    const eventId = getEventId(market);
    const tickSize = getTickSize(market);
    const negRisk = getNegRisk(market);

    for (let i = 0; i < outcomes.length; i += 1) {
      const tokenId = toString(tokenIds[i]);
      if (!tokenId) continue;
      const outcome = toString(outcomes[i]) || `outcome-${i}`;

      const askPrice = toNumber(prices[i]);
      if (askPrice === null) continue;
      if (askPrice < minPrice || askPrice > maxPrice) continue;

      candidates.push({
        marketId,
        eventId,
        question,
        outcome,
        tokenId,
        askPrice,
        liquidity,
        tickSize,
        negRisk
      });
    }
  }

  return candidates;
}
