import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreNetworkPolicySchema, type CoreNetworkPolicy } from "./core-network-policy.js";

export type RestoreCoreNetworkPolicyVersionResponse = {
  coreNetworkPolicy?: CoreNetworkPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreCoreNetworkPolicyVersionResponseSchema: Schema<RestoreCoreNetworkPolicyVersionResponse> =
  s.object<RestoreCoreNetworkPolicyVersionResponse>(
    {
      coreNetworkPolicy: s.optional(s.lazy(() => coreNetworkPolicySchema)),
      _keysMap: {
        coreNetworkPolicy: "CoreNetworkPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
