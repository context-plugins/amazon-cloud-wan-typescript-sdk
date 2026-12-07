import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrefixListAssociation = {
  /** The ID of the core network in the association. */
  coreNetworkId?: string;
  /** The ARN of the prefix list in the association. */
  prefixListArn?: string;
  /** The alias of the prefix list in the association. */
  prefixListAlias?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefixListAssociationSchema: Schema<PrefixListAssociation> = s.object<PrefixListAssociation>(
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
