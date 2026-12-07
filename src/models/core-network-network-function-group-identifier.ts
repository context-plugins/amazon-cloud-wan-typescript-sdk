import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoreNetworkNetworkFunctionGroupIdentifier = {
  /** The ID of the core network. */
  coreNetworkId?: string;
  /** The network function group name. */
  networkFunctionGroupName?: string;
  /** The location for the core network edge. */
  edgeLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkNetworkFunctionGroupIdentifierSchema: Schema<CoreNetworkNetworkFunctionGroupIdentifier> =
  s.object<CoreNetworkNetworkFunctionGroupIdentifier>(
    {
      coreNetworkId: s.optional(s.string()),
      networkFunctionGroupName: s.optional(s.string()),
      edgeLocation: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        networkFunctionGroupName: "NetworkFunctionGroupName",
        edgeLocation: "EdgeLocation",
      },
    },
    { additionalProperties: s.json() },
  );
