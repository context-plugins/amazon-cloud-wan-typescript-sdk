import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coreNetworkPolicyVersionSchema,
  type CoreNetworkPolicyVersion,
} from "./core-network-policy-version.js";

export type ListCoreNetworkPolicyVersionsResponse = {
  /** Describes core network policy versions. */
  coreNetworkPolicyVersions?: CoreNetworkPolicyVersion[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCoreNetworkPolicyVersionsResponseSchema: Schema<ListCoreNetworkPolicyVersionsResponse> =
  s.object<ListCoreNetworkPolicyVersionsResponse>(
    {
      coreNetworkPolicyVersions: s.optional(s.array(s.lazy(() => coreNetworkPolicyVersionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkPolicyVersions: "CoreNetworkPolicyVersions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
