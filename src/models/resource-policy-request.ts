import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourcePolicyRequest = {
  /** The JSON resource policy document. */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcePolicyRequestSchema: Schema<ResourcePolicyRequest> = s.object<ResourcePolicyRequest>(
  {
    policyDocument: s.string(),
    _keysMap: {
      policyDocument: "PolicyDocument",
    },
  },
  { additionalProperties: s.json() },
);
