import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreNetworkSummarySchema, type CoreNetworkSummary } from "./core-network-summary.js";

export type ListCoreNetworksResponse = {
  /** Describes the list of core networks. */
  coreNetworks?: CoreNetworkSummary[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCoreNetworksResponseSchema: Schema<ListCoreNetworksResponse> =
  s.object<ListCoreNetworksResponse>(
    {
      coreNetworks: s.optional(s.array(s.lazy(() => coreNetworkSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        coreNetworks: "CoreNetworks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
