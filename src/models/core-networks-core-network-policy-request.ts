import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoreNetworksCoreNetworkPolicyRequest = {
  /** The policy document. */
  policyDocument: string;
  /** a core network policy description. */
  description?: string;
  /** The ID of a core network policy. */
  latestVersionId?: number;
  /** The client token associated with the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworksCoreNetworkPolicyRequestSchema: Schema<CoreNetworksCoreNetworkPolicyRequest> =
  s.object<CoreNetworksCoreNetworkPolicyRequest>(
    {
      policyDocument: s.string(),
      description: s.optional(s.string()),
      latestVersionId: s.optional(s.int()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        policyDocument: "PolicyDocument",
        description: "Description",
        latestVersionId: "LatestVersionId",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
