import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreNetworkSchema, type CoreNetwork } from "./core-network.js";

export type GetCoreNetworkResponse = {
  coreNetwork?: CoreNetwork;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCoreNetworkResponseSchema: Schema<GetCoreNetworkResponse> = s.object<GetCoreNetworkResponse>(
  {
    coreNetwork: s.optional(s.lazy(() => coreNetworkSchema)),
    _keysMap: {
      coreNetwork: "CoreNetwork",
    },
  },
  { additionalProperties: s.json() },
);
