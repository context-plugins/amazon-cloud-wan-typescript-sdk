import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalNetworkSchema, type GlobalNetwork } from "./global-network.js";

export type DescribeGlobalNetworksResponse = {
  /** Information about the global networks. */
  globalNetworks?: GlobalNetwork[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGlobalNetworksResponseSchema: Schema<DescribeGlobalNetworksResponse> =
  s.object<DescribeGlobalNetworksResponse>(
    {
      globalNetworks: s.optional(s.array(s.lazy(() => globalNetworkSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        globalNetworks: "GlobalNetworks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
