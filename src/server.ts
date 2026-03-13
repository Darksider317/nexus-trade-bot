import express, { type Response } from "express";
import path from "node:path";
import { z } from "zod";

import { resolveConfig, type AppConfig, type ConfigOverrides } from "./config";
import { runBot, type BotLogEvent } from "./engine";
import {
  loadUiSettings,
  normalizeSettings,
  saveUiSettings,
  settingsFilePath,
  type UiSettings
} from "./ui-settings";

type RunnerStatus = "idle" | "running";

type PublicState = {
  status: RunnerStatus;
  startedAt: string | null;
  mode: "DRY" | "LIVE" | null;
  loop: boolean;
  runCount: number;
  lastError: string | null;
  hasPrivateKey: boolean;
  hasFunder: boolean;
};

const configInputSchema = z
  .object({
  live: z.boolean().optional(),
  host: z.string().optional(),
  gammaHost: z.string().optional(),
  chainId: z.number().optional(),
  signatureType: z.number().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  orderNotional: z.number().optional(),
  maxTotalNotional: z.number().optional(),
  maxOrdersPerRun: z.number().optional(),
  maxOrdersPerEvent: z.number().optional(),
  minLiquidity: z.number().optional(),
  pageSize: z.number().optional(),
  pages: z.number().optional(),
  pollSeconds: z.number().optional(),
    seed: z.number().optional(),
    privateKey: z.string().optional(),
    funder: z.string().optional()
  })
  .strict();

const app = express();
app.use(express.json({ limit: "1mb" }));

const publicDir = path.join(process.cwd(), "public");
app.use(express.static(publicDir));

let currentAbort: AbortController | null = null;
let runPromise: Promise<void> | null = null;
const logBuffer: BotLogEvent[] = [];
const clients = new Set<Response>();
let uiSettings: UiSettings = loadUiSettings();

const state: PublicState = {
  status: "idle",
  startedAt: null,
  mode: null,
  loop: false,
  runCount: 0,
  lastError: null,
  hasPrivateKey: false,
  hasFunder: false
};

function pushLog(event: BotLogEvent): void {
  logBuffer.push(event);
  if (logBuffer.length > 500) {
    logBuffer.splice(0, logBuffer.length - 500);
  }
  broadcast("log", event);
}

function broadcast(eventName: string, payload: unknown): void {
  const body = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const client of clients) {
    client.write(body);
  }
}

function pushState(): void {
  broadcast("state", state);
}

function nowIso(): string {
  return new Date().toISOString();
}

function publicConfig(cfg: AppConfig, includeSecrets = false): Record<string, unknown> {
  const base = {
    host: cfg.host,
    gammaHost: cfg.gammaHost,
    chainId: cfg.chainId,
    signatureType: cfg.signatureType,
    minPrice: cfg.minPrice,
    maxPrice: cfg.maxPrice,
    orderNotional: cfg.orderNotional,
    maxTotalNotional: cfg.maxTotalNotional,
    maxOrdersPerRun: cfg.maxOrdersPerRun,
    maxOrdersPerEvent: cfg.maxOrdersPerEvent,
    minLiquidity: cfg.minLiquidity,
    pageSize: cfg.pageSize,
    pages: cfg.pages,
    pollSeconds: cfg.pollSeconds,
    seed: cfg.seed
  };

  if (!includeSecrets) {
    return base;
  }

  return {
    ...base,
    privateKey: cfg.privateKey ?? "",
    funder: cfg.funder ?? ""
  };
}

function refreshSecretFlags(cfg: AppConfig): void {
  state.hasPrivateKey = Boolean(cfg.privateKey);
  state.hasFunder = Boolean(cfg.funder);
}

function parseConfigInput(input: unknown): ConfigOverrides {
  const parsed = configInputSchema.safeParse(input ?? {});
  if (!parsed.success) {
    throw new Error(JSON.stringify(parsed.error.flatten()));
  }
  return normalizeSettings(parsed.data);
}

function buildConfig(overrides: ConfigOverrides = {}): AppConfig {
  const merged = normalizeSettings({
    ...uiSettings,
    ...overrides
  });
  return resolveConfig(merged);
}

function safeInitialConfig(): AppConfig {
  try {
    const cfg = buildConfig();
    refreshSecretFlags(cfg);
    return cfg;
  } catch {
    uiSettings = {};
    const cfg = resolveConfig();
    refreshSecretFlags(cfg);
    return cfg;
  }
}

function finishRun(error: string | null): void {
  state.status = "idle";
  state.startedAt = null;
  state.mode = null;
  state.loop = false;
  state.lastError = error;
  currentAbort = null;
  runPromise = null;
  pushState();
}

app.get("/api/defaults", (_req, res) => {
  const cfg = safeInitialConfig();
  res.json({
    config: publicConfig(cfg, true),
    hasPrivateKey: state.hasPrivateKey,
    hasFunder: state.hasFunder,
    settingsPath: settingsFilePath
  });
});

app.get("/api/settings", (_req, res) => {
  const cfg = safeInitialConfig();
  res.json({
    settings: publicConfig(cfg, true),
    settingsPath: settingsFilePath
  });
});

app.post("/api/settings", (req, res) => {
  let input: ConfigOverrides;
  try {
    input = parseConfigInput(req.body);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    res.status(400).json({ error: message });
    return;
  }

  const merged = normalizeSettings({
    ...uiSettings,
    ...input
  });

  let cfg: AppConfig;
  try {
    cfg = resolveConfig(merged);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    res.status(400).json({ error: message });
    return;
  }

  uiSettings = merged;
  saveUiSettings(uiSettings);
  refreshSecretFlags(cfg);
  pushState();
  pushLog({
    at: nowIso(),
    level: "info",
    message: "Settings saved",
    data: {
      mode: cfg.live ? "LIVE_DEFAULT" : "DRY_DEFAULT",
      settingsPath: settingsFilePath
    }
  });

  res.json({
    ok: true,
    config: publicConfig(cfg, true),
    hasPrivateKey: state.hasPrivateKey,
    hasFunder: state.hasFunder
  });
});

app.get("/api/state", (_req, res) => {
  res.json({
    state,
    recentLogs: logBuffer.slice(-120)
  });
});

app.get("/api/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders();

  clients.add(res);
  res.write(`event: state\ndata: ${JSON.stringify(state)}\n\n`);
  for (const item of logBuffer.slice(-120)) {
    res.write(`event: log\ndata: ${JSON.stringify(item)}\n\n`);
  }

  req.on("close", () => {
    clients.delete(res);
  });
});

app.post("/api/run", async (req, res) => {
  if (state.status === "running") {
    res.status(409).json({ error: "A run is already active. Stop it first." });
    return;
  }

  let input: ConfigOverrides;
  try {
    input = parseConfigInput(req.body);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    res.status(400).json({ error: message });
    return;
  }

  let cfg: AppConfig;
  try {
    cfg = buildConfig(input);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    res.status(400).json({ error: message });
    return;
  }

  currentAbort = new AbortController();
  state.status = "running";
  state.startedAt = nowIso();
  state.mode = cfg.live ? "LIVE" : "DRY";
  state.loop = cfg.pollSeconds > 0;
  state.lastError = null;
  refreshSecretFlags(cfg);
  pushState();

  pushLog({
    at: nowIso(),
    level: "info",
    message: "Runner accepted by API",
    data: {
      mode: state.mode,
      loop: state.loop,
      config: publicConfig(cfg)
    }
  });

  runPromise = runBot(cfg, {
    signal: currentAbort.signal,
    emitLog(event) {
      if (event.message === "Run finished") {
        state.runCount += 1;
        pushState();
      }
      pushLog(event);
    }
  })
    .then(() => {
      pushLog({
        at: nowIso(),
        level: "info",
        message: "Runner completed"
      });
      finishRun(null);
    })
    .catch((error: unknown) => {
      const message = error instanceof Error ? error.message : String(error);
      if (message.includes("aborted")) {
        pushLog({
          at: nowIso(),
          level: "warn",
          message: "Runner stopped by user"
        });
        finishRun(null);
        return;
      }
      pushLog({
        at: nowIso(),
        level: "error",
        message: "Runner crashed",
        data: { error: message }
      });
      finishRun(message);
    });

  res.status(202).json({
    ok: true,
    mode: state.mode,
    loop: state.loop
  });
});

app.post("/api/stop", (_req, res) => {
  if (state.status !== "running" || !currentAbort) {
    res.status(409).json({ error: "No active run." });
    return;
  }
  currentAbort.abort();
  res.json({ ok: true });
});

app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

const port = Number(process.env.PORT ?? "3210");
app.listen(port, () => {
  safeInitialConfig();
  // Intentional console log to make startup location explicit.
  console.log(`UI server: http://localhost:${port}`);
});
