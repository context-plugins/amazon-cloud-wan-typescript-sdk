import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalNetworksRequestUpdateGlobalNetwork = {
  /** A description of the global network. Constraints: Maximum length of 256 characters. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksRequestUpdateGlobalNetworkSchema: Schema<GlobalNetworksRequestUpdateGlobalNetwork> =
  s.object<GlobalNetworksRequestUpdateGlobalNetwork>(
    {
      description: s.optional(s.string()),
      _keysMap: {
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
