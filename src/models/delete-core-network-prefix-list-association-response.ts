import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCoreNetworkPrefixListAssociationResponse = {
  /** The ID of the core network from which the prefix list association was deleted. */
  coreNetworkId?: string;
  /** The ARN of the prefix list that was disassociated from the core network. */
  prefixListArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCoreNetworkPrefixListAssociationResponseSchema: Schema<DeleteCoreNetworkPrefixListAssociationResponse> =
  s.object<DeleteCoreNetworkPrefixListAssociationResponse>(
    {
      coreNetworkId: s.optional(s.string()),
      prefixListArn: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        prefixListArn: "PrefixListArn",
      },
    },
    { additionalProperties: s.json() },
  );
