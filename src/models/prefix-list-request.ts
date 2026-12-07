import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrefixListRequest = {
  /** The ID of the core network to associate with the prefix list. */
  coreNetworkId: string;
  /** The ARN of the prefix list to associate with the core network. */
  prefixListArn: string;
  /** An optional alias for the prefix list association. */
  prefixListAlias: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefixListRequestSchema: Schema<PrefixListRequest> = s.object<PrefixListRequest>(
  {
    coreNetworkId: s.string(),
    prefixListArn: s.string(),
    prefixListAlias: s.string(),
    clientToken: s.optional(s.string()),
    _keysMap: {
      coreNetworkId: "CoreNetworkId",
      prefixListArn: "PrefixListArn",
      prefixListAlias: "PrefixListAlias",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
