import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateCoreNetworkSummarySchema, type StateCoreNetworkSummary } from "./state-core-network-summary.js";
import { tagSchema, type Tag } from "./tag.js";

export type CoreNetworkSummary = {
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** a core network ARN. */
  coreNetworkArn?: string;
  /** The global network ID. */
  globalNetworkId?: string;
  /** The ID of the account owner. */
  ownerAccountId?: string;
  /** The state of a core network. */
  state?: StateCoreNetworkSummary;
  /** The description of a core network. */
  description?: string;
  /** The key-value tags associated with a core network summary. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkSummarySchema: Schema<CoreNetworkSummary> = s.object<CoreNetworkSummary>(
  {
    coreNetworkId: s.optional(s.string()),
    coreNetworkArn: s.optional(s.string()),
    globalNetworkId: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateCoreNetworkSummarySchema)),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      coreNetworkId: "CoreNetworkId",
      coreNetworkArn: "CoreNetworkArn",
      globalNetworkId: "GlobalNetworkId",
      ownerAccountId: "OwnerAccountId",
      state: "State",
      description: "Description",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
