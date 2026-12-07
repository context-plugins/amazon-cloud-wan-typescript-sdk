import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkRouteDestination = {
  /** The ID of a core network attachment. */
  coreNetworkAttachmentId?: string;
  /** The ID of the transit gateway attachment. */
  transitGatewayAttachmentId?: string;
  /** The name of the segment. */
  segmentName?: string;
  /** The network function group name associated with the destination. */
  networkFunctionGroupName?: string;
  /** The edge location for the network destination. */
  edgeLocation?: string;
  /** The resource type. */
  resourceType?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkRouteDestinationSchema: Schema<NetworkRouteDestination> =
  s.object<NetworkRouteDestination>(
    {
      coreNetworkAttachmentId: s.optional(s.string()),
      transitGatewayAttachmentId: s.optional(s.string()),
      segmentName: s.optional(s.string()),
      networkFunctionGroupName: s.optional(s.string()),
      edgeLocation: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      _keysMap: {
        coreNetworkAttachmentId: "CoreNetworkAttachmentId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        segmentName: "SegmentName",
        networkFunctionGroupName: "NetworkFunctionGroupName",
        edgeLocation: "EdgeLocation",
        resourceType: "ResourceType",
        resourceId: "ResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
