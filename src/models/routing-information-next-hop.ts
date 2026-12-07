import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingInformationNextHop = {
  /** The IP address of the next hop. */
  ipAddress?: string;
  /** The ID of the core network attachment for the next hop. */
  coreNetworkAttachmentId?: string;
  /** The ID of the resource for the next hop. */
  resourceId?: string;
  /** The type of resource for the next hop. */
  resourceType?: string;
  /** The name of the segment for the next hop. */
  segmentName?: string;
  /** The edge location for the next hop. */
  edgeLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingInformationNextHopSchema: Schema<RoutingInformationNextHop> =
  s.object<RoutingInformationNextHop>(
    {
      ipAddress: s.optional(s.string()),
      coreNetworkAttachmentId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      segmentName: s.optional(s.string()),
      edgeLocation: s.optional(s.string()),
      _keysMap: {
        ipAddress: "IpAddress",
        coreNetworkAttachmentId: "CoreNetworkAttachmentId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        segmentName: "SegmentName",
        edgeLocation: "EdgeLocation",
      },
    },
    { additionalProperties: s.json() },
  );
