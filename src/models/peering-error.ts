import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codePeeringErrorSchema, type CodePeeringError } from "./code-peering-error.js";
import { permissionsErrorContextSchema, type PermissionsErrorContext } from "./permissions-error-context.js";

export type PeeringError = {
  /** The error code for the peering request. */
  code?: CodePeeringError;
  /** The message associated with the error code. */
  message?: string;
  /** The ARN of the requested peering resource. */
  resourceArn?: string;
  /** The ID of the Peering request. */
  requestId?: string;
  missingPermissionsContext?: PermissionsErrorContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peeringErrorSchema: Schema<PeeringError> = s.object<PeeringError>(
  {
    code: s.optional(s.lazy(() => codePeeringErrorSchema)),
    message: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    requestId: s.optional(s.string()),
    missingPermissionsContext: s.optional(s.lazy(() => permissionsErrorContextSchema)),
    _keysMap: {
      code: "Code",
      message: "Message",
      resourceArn: "ResourceArn",
      requestId: "RequestId",
      missingPermissionsContext: "MissingPermissionsContext",
    },
  },
  { additionalProperties: s.json() },
);
