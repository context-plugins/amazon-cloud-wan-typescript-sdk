import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the type of change event. */
export const TypeCoreNetworkChangeEvent = {
  CoreNetworkSegment: "CORE_NETWORK_SEGMENT",
  NetworkFunctionGroup: "NETWORK_FUNCTION_GROUP",
  CoreNetworkEdge: "CORE_NETWORK_EDGE",
  AttachmentMapping: "ATTACHMENT_MAPPING",
  AttachmentRoutePropagation: "ATTACHMENT_ROUTE_PROPAGATION",
  AttachmentRouteStatic: "ATTACHMENT_ROUTE_STATIC",
  RoutingPolicy: "ROUTING_POLICY",
  RoutingPolicySegmentAssociation: "ROUTING_POLICY_SEGMENT_ASSOCIATION",
  RoutingPolicyEdgeAssociation: "ROUTING_POLICY_EDGE_ASSOCIATION",
  RoutingPolicyAttachmentAssociation: "ROUTING_POLICY_ATTACHMENT_ASSOCIATION",
  CoreNetworkConfiguration: "CORE_NETWORK_CONFIGURATION",
  SegmentsConfiguration: "SEGMENTS_CONFIGURATION",
  SegmentActionsConfiguration: "SEGMENT_ACTIONS_CONFIGURATION",
  AttachmentPoliciesConfiguration: "ATTACHMENT_POLICIES_CONFIGURATION",
} as const;
export type TypeCoreNetworkChangeEvent =
  | (typeof TypeCoreNetworkChangeEvent)[keyof typeof TypeCoreNetworkChangeEvent]
  | (string & {});

export const typeCoreNetworkChangeEventSchema: EnumSchema<TypeCoreNetworkChangeEvent> =
  s.enumOf<TypeCoreNetworkChangeEvent>(TypeCoreNetworkChangeEvent);
