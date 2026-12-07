import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalNetworkSchema, type GlobalNetwork } from "./global-network.js";

export type DeleteGlobalNetworkResponse = {
  globalNetwork?: GlobalNetwork;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGlobalNetworkResponseSchema: Schema<DeleteGlobalNetworkResponse> =
  s.object<DeleteGlobalNetworkResponse>(
    {
      globalNetwork: s.optional(s.lazy(() => globalNetworkSchema)),
      _keysMap: {
        globalNetwork: "GlobalNetwork",
      },
    },
    { additionalProperties: s.json() },
  );
