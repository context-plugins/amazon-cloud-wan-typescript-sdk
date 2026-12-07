import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCoreNetworkPrefixListAssociationResponse = {
  /** The ID of the core network associated with the prefix list. */
  coreNetworkId?: string;
  /** The ARN of the prefix list that was associated with the core network. */
  prefixListArn?: string;
  /** The alias of the prefix list association, if provided. */
  prefixListAlias?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCoreNetworkPrefixListAssociationResponseSchema: Schema<CreateCoreNetworkPrefixListAssociationResponse> =
  s.object<CreateCoreNetworkPrefixListAssociationResponse>(
    {
      coreNetworkId: s.optional(s.string()),
      prefixListArn: s.optional(s.string()),
      prefixListAlias: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        prefixListArn: "PrefixListArn",
        prefixListAlias: "PrefixListAlias",
      },
    },
    { additionalProperties: s.json() },
  );
