import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoreNetworkPolicyError = {
  /** The error code associated with a core network policy error. */
  errorCode: string;
  /** The message associated with a core network policy error code. */
  message: string;
  /** The JSON path where the error was discovered in the policy document. */
  path?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkPolicyErrorSchema: Schema<CoreNetworkPolicyError> = s.object<CoreNetworkPolicyError>(
  {
    errorCode: s.string(),
    message: s.string(),
    path: s.optional(s.string()),
    _keysMap: {
      errorCode: "ErrorCode",
      message: "Message",
      path: "Path",
    },
  },
  { additionalProperties: s.json() },
);
