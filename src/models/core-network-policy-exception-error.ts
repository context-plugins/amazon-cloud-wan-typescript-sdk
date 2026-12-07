import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreNetworkPolicyErrorSchema, type CoreNetworkPolicyError } from "./core-network-policy-error.js";

export type CoreNetworkPolicyExceptionError = {
  message: string;
  /** Describes a core network policy exception. */
  errors?: CoreNetworkPolicyError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkPolicyExceptionErrorSchema: Schema<CoreNetworkPolicyExceptionError> =
  s.object<CoreNetworkPolicyExceptionError>(
    {
      message: s.string(),
      errors: s.optional(s.array(s.lazy(() => coreNetworkPolicyErrorSchema))),
      _keysMap: {
        message: "Message",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
