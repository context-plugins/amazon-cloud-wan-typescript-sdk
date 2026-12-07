import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type ConnectPeerError = {
  /** The error code for the Connect peer request. */
  code?: Code;
  /** The message associated with the error code. */
  message?: string;
  /** The ARN of the requested Connect peer resource. */
  resourceArn?: string;
  /** The ID of the Connect peer request. */
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectPeerErrorSchema: Schema<ConnectPeerError> = s.object<ConnectPeerError>(
  {
    code: s.optional(s.lazy(() => codeSchema)),
    message: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    requestId: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
      resourceArn: "ResourceArn",
      requestId: "RequestId",
    },
  },
  { additionalProperties: s.json() },
);
