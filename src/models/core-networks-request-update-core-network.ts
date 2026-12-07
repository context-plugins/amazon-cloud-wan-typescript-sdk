import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoreNetworksRequestUpdateCoreNetwork = {
  /** The description of the update. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworksRequestUpdateCoreNetworkSchema: Schema<CoreNetworksRequestUpdateCoreNetwork> =
  s.object<CoreNetworksRequestUpdateCoreNetwork>(
    {
      description: s.optional(s.string()),
      _keysMap: {
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
