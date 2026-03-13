import { Wallet } from "@ethersproject/wallet";
import {
  ClobClient,
  OrderType,
  Side,
  type ApiKeyCreds,
  type TickSize
} from "@polymarket/clob-client";

type TraderParams = {
  host: string;
  chainId: number;
  signatureType: number;
  privateKey: string;
  funder: string;
};

export type PlaceOrderParams = {
  tokenId: string;
  price: number;
  size: number;
  tickSize: TickSize;
  negRisk: boolean;
};

export class Trader {
  private readonly client: ClobClient;

  private constructor(client: ClobClient) {
    this.client = client;
  }

  static async create(params: TraderParams): Promise<Trader> {
    const signer = new Wallet(params.privateKey);
    const bootstrap = new ClobClient(params.host, params.chainId, signer);
    const creds: ApiKeyCreds = await bootstrap.createOrDeriveApiKey();
    const client = new ClobClient(
      params.host,
      params.chainId,
      signer,
      creds,
      params.signatureType,
      params.funder,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      true
    );
    return new Trader(client);
  }

  private static responseError(response: unknown): string | null {
    if (!response || typeof response !== "object") return null;
    const record = response as Record<string, unknown>;
    if (typeof record.error === "string" && record.error.trim()) {
      return record.error.trim();
    }
    if (typeof record.errorMsg === "string" && record.errorMsg.trim()) {
      return record.errorMsg.trim();
    }
    if (record.success === false) {
      return "Order rejected by CLOB API";
    }
    return null;
  }

  async placeLimitBuy(input: PlaceOrderParams): Promise<unknown> {
    const order = {
      tokenID: input.tokenId,
      price: input.price,
      side: Side.BUY,
      size: input.size
    };
    const options = {
      tickSize: input.tickSize,
      negRisk: input.negRisk
    };
    const response = await this.client.createAndPostOrder(order, options, OrderType.GTC);
    const error = Trader.responseError(response);
    if (error) {
      throw new Error(error);
    }
    return response;
  }
}
