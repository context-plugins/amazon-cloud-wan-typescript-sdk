import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalNetworkSchema, type GlobalNetwork } from "./global-network.js";

export type CreateGlobalNetworkResponse = {
  globalNetwork?: GlobalNetwork;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGlobalNetworkResponseSchema: Schema<CreateGlobalNetworkResponse> =
  s.object<CreateGlobalNetworkResponse>(
    {
      globalNetwork: s.optional(s.lazy(() => globalNetworkSchema)),
      _keysMap: {
        globalNetwork: "GlobalNetwork",
      },
    },
    { additionalProperties: s.json() },
  );
