import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkResourceSchema, type NetworkResource } from "./network-resource.js";

export type GetNetworkResourcesResponse = {
  /** The network resources. */
  networkResources?: NetworkResource[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkResourcesResponseSchema: Schema<GetNetworkResourcesResponse> =
  s.object<GetNetworkResourcesResponse>(
    {
      networkResources: s.optional(s.array(s.lazy(() => networkResourceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkResources: "NetworkResources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
