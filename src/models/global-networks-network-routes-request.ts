import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeTableIdentifierSchema, type RouteTableIdentifier } from "./route-table-identifier.js";
import {
  stateGlobalNetworksNetworkRoutesRequestSchema,
  type StateGlobalNetworksNetworkRoutesRequest,
} from "./state-global-networks-network-routes-request.js";
import {
  typeGlobalNetworksNetworkRoutesRequestSchema,
  type TypeGlobalNetworksNetworkRoutesRequest,
} from "./type-global-networks-network-routes-request.js";

export type GlobalNetworksNetworkRoutesRequest = {
  routeTableIdentifier: RouteTableIdentifier;
  /** An exact CIDR block. */
  exactCidrMatches?: string[];
  /** The most specific route that matches the traffic (longest prefix match). */
  longestPrefixMatches?: string[];
  /** The routes with a subnet that match the specified CIDR filter. */
  subnetOfMatches?: string[];
  /**
   * The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30,
   * then the result returns 10.0.1.0/29.
   */
  supernetOfMatches?: string[];
  /** The IDs of the prefix lists. */
  prefixListIds?: string[];
  /** The route states. */
  states?: StateGlobalNetworksNetworkRoutesRequest[];
  /** The route types. */
  types?: TypeGlobalNetworksNetworkRoutesRequest[];
  /**
   * Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID,
   * or RESOURCE_TYPE.
   */
  destinationFilters?: Record<string, unknown>;
  /** The maximum number of results to return. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksNetworkRoutesRequestSchema: Schema<GlobalNetworksNetworkRoutesRequest> =
  s.object<GlobalNetworksNetworkRoutesRequest>(
    {
      routeTableIdentifier: routeTableIdentifierSchema,
      exactCidrMatches: s.optional(s.array(s.string())),
      longestPrefixMatches: s.optional(s.array(s.string())),
      subnetOfMatches: s.optional(s.array(s.string())),
      supernetOfMatches: s.optional(s.array(s.string())),
      prefixListIds: s.optional(s.array(s.string())),
      states: s.optional(s.array(s.lazy(() => stateGlobalNetworksNetworkRoutesRequestSchema))),
      types: s.optional(s.array(s.lazy(() => typeGlobalNetworksNetworkRoutesRequestSchema))),
      destinationFilters: s.optional(s.record(s.string(), s.unknown())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routeTableIdentifier: "RouteTableIdentifier",
        exactCidrMatches: "ExactCidrMatches",
        longestPrefixMatches: "LongestPrefixMatches",
        subnetOfMatches: "SubnetOfMatches",
        supernetOfMatches: "SupernetOfMatches",
        prefixListIds: "PrefixListIds",
        states: "States",
        types: "Types",
        destinationFilters: "DestinationFilters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
