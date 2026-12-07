import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottlingExceptionError = {
  message: string;
  /** Indicates when to retry the request. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingExceptionErrorSchema: Schema<ThrottlingExceptionError> =
  s.object<ThrottlingExceptionError>(
    {
      message: s.string(),
      retryAfterSeconds: s.optional(s.int()),
      _keysMap: {
        message: "Message",
        retryAfterSeconds: "RetryAfterSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
