import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePolicyResponse = {
  /** The resource policy document. */
  policyDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePolicyResponseSchema: Schema<GetResourcePolicyResponse> =
  s.object<GetResourcePolicyResponse>(
    {
      policyDocument: s.optional(s.string()),
      _keysMap: {
        policyDocument: "PolicyDocument",
      },
    },
    { additionalProperties: s.json() },
  );
