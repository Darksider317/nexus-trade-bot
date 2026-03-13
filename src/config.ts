import { Command } from "commander";
import { config as loadEnv } from "dotenv";
import { z } from "zod";

loadEnv({ quiet: true });

function envString(name: string): string | undefined {
  const value = process.env[name];
  if (!value) return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function envNumber(name: string): number | undefined {
  const raw = envString(name);
  if (!raw) return undefined;
  const num = Number(raw);
  return Number.isFinite(num) ? num : undefined;
}

const configSchema = z
  .object({
    live: z.boolean(),
    host: z.string().url(),
    gammaHost: z.string().url(),
    chainId: z.number().int().positive(),
    signatureType: z.number().int().min(0),
    minPrice: z.number().positive(),
    maxPrice: z.number().positive(),
    orderNotional: z.number().positive(),
    maxTotalNotional: z.number().positive(),
    maxOrdersPerRun: z.number().int().positive(),
    maxOrdersPerEvent: z.number().int().positive(),
    minLiquidity: z.number().nonnegative(),
    pageSize: z.number().int().min(1).max(500),
    pages: z.number().int().min(1).max(50),
    pollSeconds: z.number().int().min(0),
    seed: z.number().int(),
    privateKey: z.string().optional(),
    funder: z.string().optional()
  })
  .superRefine((value, ctx) => {
    if (value.minPrice > value.maxPrice) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "minPrice must be <= maxPrice",
        path: ["minPrice"]
      });
    }
    if (value.live && !value.privateKey) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "POLY_PRIVATE_KEY is required in --live mode",
        path: ["privateKey"]
      });
    }
    if (value.live && !value.funder) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "POLY_FUNDER is required in --live mode",
        path: ["funder"]
      });
    }
  });

export type AppConfig = z.infer<typeof configSchema>;

export type ConfigOverrides = Partial<{
  live: boolean;
  host: string;
  gammaHost: string;
  chainId: number;
  signatureType: number;
  minPrice: number;
  maxPrice: number;
  orderNotional: number;
  maxTotalNotional: number;
  maxOrdersPerRun: number;
  maxOrdersPerEvent: number;
  minLiquidity: number;
  pageSize: number;
  pages: number;
  pollSeconds: number;
  seed: number;
  privateKey: string;
  funder: string;
}>;

function defaultRawConfig(): ConfigOverrides {
  return {
    live: false,
    host: envString("POLY_HOST") ?? "https://clob.polymarket.com",
    gammaHost: envString("POLY_GAMMA_HOST") ?? "https://gamma-api.polymarket.com",
    chainId: envNumber("POLY_CHAIN_ID") ?? 137,
    signatureType: envNumber("POLY_SIGNATURE_TYPE") ?? 1,
    minPrice: envNumber("BOT_MIN_PRICE") ?? 0.002,
    maxPrice: envNumber("BOT_MAX_PRICE") ?? 0.02,
    orderNotional: envNumber("BOT_ORDER_NOTIONAL") ?? 10,
    maxTotalNotional: envNumber("BOT_MAX_TOTAL_NOTIONAL") ?? 100,
    maxOrdersPerRun: envNumber("BOT_MAX_ORDERS_PER_RUN") ?? 20,
    maxOrdersPerEvent: envNumber("BOT_MAX_ORDERS_PER_EVENT") ?? 1,
    minLiquidity: envNumber("BOT_MIN_LIQUIDITY") ?? 5000,
    pageSize: envNumber("BOT_PAGE_SIZE") ?? 200,
    pages: envNumber("BOT_PAGES") ?? 5,
    pollSeconds: envNumber("BOT_POLL_SECONDS") ?? 0,
    seed: envNumber("BOT_SEED") ?? 42,
    privateKey: envString("POLY_PRIVATE_KEY"),
    funder: envString("POLY_FUNDER")
  };
}

export function resolveConfig(overrides: ConfigOverrides = {}): AppConfig {
  const compact = Object.fromEntries(
    Object.entries(overrides).filter(([, value]) => value !== undefined)
  ) as ConfigOverrides;
  return configSchema.parse({
    ...defaultRawConfig(),
    ...compact
  });
}

export function loadConfig(argv: string[] = process.argv): AppConfig {
  const program = new Command();
  program
    .name("nexus-trade-bot")
    .description("Mass low-price outcome buyer for Polymarket")
    .option("--live", "Send real orders")
    .option("--host <url>", "CLOB host")
    .option("--gamma-host <url>", "Gamma host")
    .option("--chain-id <n>", "Chain id", Number)
    .option("--signature-type <n>", "Signature type", Number)
    .option("--min-price <n>", "Min outcome price", Number)
    .option("--max-price <n>", "Max outcome price", Number)
    .option("--order-notional <n>", "USDC per order", Number)
    .option("--max-total-notional <n>", "Total budget per run", Number)
    .option("--max-orders-per-run <n>", "Max orders per run", Number)
    .option("--max-orders-per-event <n>", "Max orders per event", Number)
    .option("--min-liquidity <n>", "Min market liquidity", Number)
    .option("--page-size <n>", "Markets per page", Number)
    .option("--pages <n>", "Pages to scan", Number)
    .option("--poll-seconds <n>", "Loop interval; 0 means single run", Number)
    .option("--seed <n>", "Random seed", Number);

  program.parse(argv);
  const cli = program.opts<Record<string, unknown>>();

  const cliOverrides: ConfigOverrides = {
    live: Boolean(cli.live ?? false),
    host: cli.host as string | undefined,
    gammaHost: cli.gammaHost as string | undefined,
    chainId: cli.chainId as number | undefined,
    signatureType: cli.signatureType as number | undefined,
    minPrice: cli.minPrice as number | undefined,
    maxPrice: cli.maxPrice as number | undefined,
    orderNotional: cli.orderNotional as number | undefined,
    maxTotalNotional: cli.maxTotalNotional as number | undefined,
    maxOrdersPerRun: cli.maxOrdersPerRun as number | undefined,
    maxOrdersPerEvent: cli.maxOrdersPerEvent as number | undefined,
    minLiquidity: cli.minLiquidity as number | undefined,
    pageSize: cli.pageSize as number | undefined,
    pages: cli.pages as number | undefined,
    pollSeconds: cli.pollSeconds as number | undefined,
    seed: cli.seed as number | undefined
  };

  return resolveConfig(cliOverrides);
}
