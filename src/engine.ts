import { type AppConfig } from "./config";
import { extractCandidates, fetchMarkets, type OutcomeCandidate } from "./gamma";
import { Trader } from "./trader";

export type BotLogLevel = "info" | "warn" | "error";

export type BotLogEvent = {
  at: string;
  level: BotLogLevel;
  message: string;
  data?: Record<string, unknown>;
};

export type BotRunSummary = {
  mode: "DRY" | "LIVE";
  markets: number;
  candidates: number;
  planned: number;
  placed: number;
  spent: number;
};

type EmitLog = (event: BotLogEvent) => void;

function nowIso(): string {
  return new Date().toISOString();
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);

    const onAbort = () => {
      cleanup();
      reject(new Error("Run aborted"));
    };

    const cleanup = () => {
      clearTimeout(timer);
      if (signal) {
        signal.removeEventListener("abort", onAbort);
      }
    };

    if (signal) {
      if (signal.aborted) {
        cleanup();
        reject(new Error("Run aborted"));
        return;
      }
      signal.addEventListener("abort", onAbort, { once: true });
    }
  });
}

function emit(emitLog: EmitLog, level: BotLogLevel, message: string, data?: Record<string, unknown>): void {
  emitLog({ at: nowIso(), level, message, data });
}

function parseOrderResult(response: unknown): {
  status: string;
  txCount: number;
  filled: boolean;
} {
  if (!response || typeof response !== "object") {
    return { status: "unknown", txCount: 0, filled: false };
  }
  const record = response as Record<string, unknown>;
  const statusRaw = typeof record.status === "string" ? record.status : "unknown";
  const status = statusRaw.toLowerCase();
  const txHashes = Array.isArray(record.transactionsHashes)
    ? record.transactionsHashes
    : [];
  const txCount = txHashes.length;
  const filledByStatus = status.includes("match") || status.includes("fill") || status.includes("exec");
  const filled = filledByStatus || txCount > 0;
  return { status: statusRaw, txCount, filled };
}

function checkAbort(signal: AbortSignal | undefined): void {
  if (signal?.aborted) {
    throw new Error("Run aborted");
  }
}

type PlannedOrder = {
  candidate: OutcomeCandidate;
  notional: number;
  size: number;
};

function buildPlan(
  candidates: OutcomeCandidate[],
  maxOrdersPerRun: number,
  maxOrdersPerEvent: number,
  orderNotional: number,
  maxTotalNotional: number
): PlannedOrder[] {
  const plan: PlannedOrder[] = [];
  let spent = 0;
  const perEvent = new Map<string, number>();

  for (const candidate of candidates) {
    if (plan.length >= maxOrdersPerRun) break;
    if (spent >= maxTotalNotional) break;

    if (candidate.eventId) {
      const used = perEvent.get(candidate.eventId) ?? 0;
      if (used >= maxOrdersPerEvent) continue;
    }

    const remaining = maxTotalNotional - spent;
    const notional = Math.min(orderNotional, remaining);
    if (notional <= 0) break;

    const size = Number((notional / candidate.askPrice).toFixed(4));
    if (!Number.isFinite(size) || size <= 0) continue;

    plan.push({ candidate, notional, size });
    spent += notional;

    if (candidate.eventId) {
      perEvent.set(candidate.eventId, (perEvent.get(candidate.eventId) ?? 0) + 1);
    }
  }

  return plan;
}

function sortCandidates(candidates: OutcomeCandidate[], seed: number): OutcomeCandidate[] {
  const randomized = [...candidates];
  let state = seed | 0;
  function nextRand(): number {
    state ^= state << 13;
    state ^= state >> 17;
    state ^= state << 5;
    return Math.abs(state);
  }

  randomized.sort((a, b) => {
    if (a.askPrice !== b.askPrice) return a.askPrice - b.askPrice;
    if (a.liquidity !== b.liquidity) return b.liquidity - a.liquidity;
    return (nextRand() % 1000) - (nextRand() % 1000);
  });

  return randomized;
}

async function runOnce(
  cfg: AppConfig,
  trader: Trader | null,
  emitLog: EmitLog,
  signal?: AbortSignal
): Promise<BotRunSummary> {
  checkAbort(signal);
  const mode: "DRY" | "LIVE" = cfg.live ? "LIVE" : "DRY";
  emit(emitLog, "info", "Run started", { mode });

  const markets = await fetchMarkets(cfg.gammaHost, cfg.pageSize, cfg.pages);
  emit(emitLog, "info", "Markets fetched", { count: markets.length });
  checkAbort(signal);

  const candidates = extractCandidates(markets, cfg.minPrice, cfg.maxPrice, cfg.minLiquidity);
  if (candidates.length === 0) {
    emit(emitLog, "warn", "No candidates found", {
      minPrice: cfg.minPrice,
      maxPrice: cfg.maxPrice,
      minLiquidity: cfg.minLiquidity
    });
    return {
      mode,
      markets: markets.length,
      candidates: 0,
      planned: 0,
      placed: 0,
      spent: 0
    };
  }

  const sorted = sortCandidates(candidates, cfg.seed);
  const plan = buildPlan(
    sorted,
    cfg.maxOrdersPerRun,
    cfg.maxOrdersPerEvent,
    cfg.orderNotional,
    cfg.maxTotalNotional
  );

  emit(emitLog, "info", "Plan prepared", {
    candidates: candidates.length,
    planned: plan.length,
    sample: plan.slice(0, 5).map((item) => ({
      price: item.candidate.askPrice,
      outcome: item.candidate.outcome,
      question: item.candidate.question.slice(0, 80),
      tokenId: item.candidate.tokenId,
      liquidity: item.candidate.liquidity,
      marketId: item.candidate.marketId
    }))
  });

  let spent = 0;
  let placed = 0;

  for (const item of plan) {
    checkAbort(signal);
    const { candidate, notional, size } = item;
    if (!cfg.live) {
      emit(emitLog, "info", "DRY BUY", {
        price: candidate.askPrice,
        size,
        notional,
        tokenId: candidate.tokenId,
        outcome: candidate.outcome,
        question: candidate.question
      });
      spent += notional;
      placed += 1;
      continue;
    }

    if (!trader) {
      throw new Error("Trader is not initialized in live mode");
    }

    try {
      const response = await trader.placeLimitBuy({
        tokenId: candidate.tokenId,
        price: Number(candidate.askPrice.toFixed(6)),
        size,
        tickSize: candidate.tickSize,
        negRisk: candidate.negRisk
      });
      const parsed = parseOrderResult(response);
      const message = parsed.filled
        ? "LIVE BUY filled"
        : "LIVE BUY posted (not filled yet)";
      const level: BotLogLevel = parsed.filled ? "info" : "warn";

      emit(emitLog, level, message, {
        price: candidate.askPrice,
        size,
        notional,
        tokenId: candidate.tokenId,
        outcome: candidate.outcome,
        orderStatus: parsed.status,
        txCount: parsed.txCount,
        tickSize: candidate.tickSize,
        negRisk: candidate.negRisk,
        response
      });
      spent += notional;
      placed += 1;
    } catch (error) {
      emit(emitLog, "error", "LIVE BUY failed", {
        tokenId: candidate.tokenId,
        outcome: candidate.outcome,
        question: candidate.question,
        error: error instanceof Error ? error.message : String(error)
      });
    }
  }

  const summary: BotRunSummary = {
    mode,
    markets: markets.length,
    candidates: candidates.length,
    planned: plan.length,
    placed,
    spent: Number(spent.toFixed(2))
  };

  emit(emitLog, "info", "Run finished", summary);
  return summary;
}

export async function runBot(
  cfg: AppConfig,
  options: {
    emitLog?: EmitLog;
    signal?: AbortSignal;
  } = {}
): Promise<void> {
  const emitLog = options.emitLog ?? (() => {});
  const trader = cfg.live
    ? await Trader.create({
        host: cfg.host,
        chainId: cfg.chainId,
        signatureType: cfg.signatureType,
        privateKey: cfg.privateKey!,
        funder: cfg.funder!
      })
    : null;

  if (cfg.pollSeconds <= 0) {
    await runOnce(cfg, trader, emitLog, options.signal);
    return;
  }

  while (true) {
    checkAbort(options.signal);
    await runOnce(cfg, trader, emitLog, options.signal);
    checkAbort(options.signal);
    await sleep(cfg.pollSeconds * 1000, options.signal);
  }
}
