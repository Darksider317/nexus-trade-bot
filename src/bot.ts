import pino from "pino";

import { loadConfig } from "./config";
import { runBot } from "./engine";

function nowIso(): string {
  return new Date().toISOString();
}

async function main(): Promise<void> {
  const cfg = loadConfig();
  const logger = pino({
    transport:
      process.stdout.isTTY
        ? {
            target: "pino-pretty",
            options: {
              colorize: true,
              translateTime: "UTC:yyyy-mm-dd HH:MM:ss"
            }
          }
        : undefined
  });

  await runBot(cfg, {
    emitLog(event) {
      if (event.level === "error") {
        logger.error(event.data ?? {}, event.message);
      } else if (event.level === "warn") {
        logger.warn(event.data ?? {}, event.message);
      } else {
        logger.info(event.data ?? {}, event.message);
      }
    }
  });
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`[${nowIso()}] fatal: ${message}\n`);
  process.exitCode = 1;
});
