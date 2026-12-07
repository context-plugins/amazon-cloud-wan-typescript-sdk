import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoreNetworksCoreNetworkRoutingInformationRequest = {
  /** The name of the segment to filter routing information by. */
  segmentName: string;
  /** The edge location to filter routing information by. */
  edgeLocation: string;
  /**
   * Filters to apply based on next hop information. Each filter value must exactly match the
   * corresponding next hop value. Values for the same filter are joined with OR, and different
   * filters are joined with AND. The following filters are supported: core-network-attachment-id:
   * The ID of the core network attachment for the next hop, for example
   * attachment-0123456789abcdef0. segment-name: The name of the segment for the next hop.
   * edge-location: The edge location for the next hop, for example us-east-1. resource-id: The ID
   * of the resource for the next hop. resource-type: The type of resource for the
   */
  nextHopFilters?: Record<string, unknown>;
  /** Exact prefix values to match when filtering routing information. */
  exactPrefixMatches?: string[];
  /**
   * Filters routing information based on the longest prefix that matches each provided IP address.
   */
  longestPrefixMatches?: string[];
  /**
   * Prefix values to filter routing information whose prefix is a subnet of the prefixes provided.
   */
  subnetOfMatches?: string[];
  /**
   * Prefix values to filter routing information whose prefix is a supernet of the prefixes
   * provided.
   */
  supernetOfMatches?: string[];
  /** Local preference values to match when filtering routing information. */
  localPreferenceMatches?: string[];
  /** Exact AS path values to match when filtering routing information. */
  exactAsPathMatches?: string[];
  /** Multi-Exit Discriminator (MED) values to match when filtering routing information. */
  medMatches?: string[];
  /** BGP community values to match when filtering routing information. */
  communityMatches?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworksCoreNetworkRoutingInformationRequestSchema: Schema<CoreNetworksCoreNetworkRoutingInformationRequest> =
  s.object<CoreNetworksCoreNetworkRoutingInformationRequest>(
    {
      segmentName: s.string(),
      edgeLocation: s.string(),
      nextHopFilters: s.optional(s.record(s.string(), s.unknown())),
      exactPrefixMatches: s.optional(s.array(s.string())),
      longestPrefixMatches: s.optional(s.array(s.string())),
      subnetOfMatches: s.optional(s.array(s.string())),
      supernetOfMatches: s.optional(s.array(s.string())),
      localPreferenceMatches: s.optional(s.array(s.string())),
      exactAsPathMatches: s.optional(s.array(s.string())),
      medMatches: s.optional(s.array(s.string())),
      communityMatches: s.optional(s.array(s.string())),
      _keysMap: {
        segmentName: "SegmentName",
        edgeLocation: "EdgeLocation",
        nextHopFilters: "NextHopFilters",
        exactPrefixMatches: "ExactPrefixMatches",
        longestPrefixMatches: "LongestPrefixMatches",
        subnetOfMatches: "SubnetOfMatches",
        supernetOfMatches: "SupernetOfMatches",
        localPreferenceMatches: "LocalPreferenceMatches",
        exactAsPathMatches: "ExactAsPathMatches",
        medMatches: "MedMatches",
        communityMatches: "CommunityMatches",
      },
    },
    { additionalProperties: s.json() },
  );
