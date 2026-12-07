import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkResourceCountSchema, type NetworkResourceCount } from "./network-resource-count.js";

export type GetNetworkResourceCountsResponse = {
  /** The count of resources. */
  networkResourceCounts?: NetworkResourceCount[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkResourceCountsResponseSchema: Schema<GetNetworkResourceCountsResponse> =
  s.object<GetNetworkResourceCountsResponse>(
    {
      networkResourceCounts: s.optional(s.array(s.lazy(() => networkResourceCountSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkResourceCounts: "NetworkResourceCounts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
