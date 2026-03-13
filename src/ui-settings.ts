import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

import type { ConfigOverrides } from "./config";

const settingsSchema = z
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

export type UiSettings = z.infer<typeof settingsSchema>;

export const settingsFilePath = path.join(process.cwd(), ".ui-settings.json");

function cleanString(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function normalizeSettings(input: ConfigOverrides): UiSettings {
  const normalized: ConfigOverrides = {
    ...input,
    host: cleanString(input.host),
    gammaHost: cleanString(input.gammaHost),
    privateKey: cleanString(input.privateKey),
    funder: cleanString(input.funder)
  };

  const compact = Object.fromEntries(
    Object.entries(normalized).filter(([, value]) => value !== undefined)
  );

  return settingsSchema.parse(compact);
}

export function loadUiSettings(): UiSettings {
  try {
    if (!fs.existsSync(settingsFilePath)) {
      return {};
    }
    const raw = fs.readFileSync(settingsFilePath, "utf8");
    const parsed = JSON.parse(raw) as ConfigOverrides;
    return normalizeSettings(parsed);
  } catch {
    return {};
  }
}

export function saveUiSettings(settings: UiSettings): void {
  const directory = path.dirname(settingsFilePath);
  if (!fs.existsSync(directory)) {
    fs.mkdirSync(directory, { recursive: true });
  }
  fs.writeFileSync(settingsFilePath, JSON.stringify(settings, null, 2), "utf8");
}
