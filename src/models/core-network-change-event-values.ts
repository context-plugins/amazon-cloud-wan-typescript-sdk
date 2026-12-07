import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingPolicyAssociationDetailSchema,
  type RoutingPolicyAssociationDetail,
} from "./routing-policy-association-detail.js";
import {
  routingPolicyDirectionCoreNetworkChangeEventValuesSchema,
  type RoutingPolicyDirectionCoreNetworkChangeEventValues,
} from "./routing-policy-direction-core-network-change-event-values.js";

export type CoreNetworkChangeEventValues = {
  /** The edge location for the core network change event. */
  edgeLocation?: string;
  /** The edge location of the peer in a core network change event. */
  peerEdgeLocation?: string;
  /** The routing policy direction (inbound/outbound) in a core network change event. */
  routingPolicyDirection?: RoutingPolicyDirectionCoreNetworkChangeEventValues;
  /** The segment name if the change event is associated with a segment. */
  segmentName?: string;
  /** The changed network function group name. */
  networkFunctionGroupName?: string;
  /** The ID of the attachment if the change event is associated with an attachment. */
  attachmentId?: string;
  /** For a STATIC_ROUTE event, this is the IP address. */
  cidr?: string;
  /**
   * The names of the routing policies and other association details in a core network change event.
   */
  routingPolicyAssociationDetails?: RoutingPolicyAssociationDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkChangeEventValuesSchema: Schema<CoreNetworkChangeEventValues> =
  s.object<CoreNetworkChangeEventValues>(
    {
      edgeLocation: s.optional(s.string()),
      peerEdgeLocation: s.optional(s.string()),
      routingPolicyDirection: s.optional(
        s.lazy(() => routingPolicyDirectionCoreNetworkChangeEventValuesSchema),
      ),
      segmentName: s.optional(s.string()),
      networkFunctionGroupName: s.optional(s.string()),
      attachmentId: s.optional(s.string()),
      cidr: s.optional(s.string()),
      routingPolicyAssociationDetails: s.optional(
        s.array(s.lazy(() => routingPolicyAssociationDetailSchema)),
      ),
      _keysMap: {
        edgeLocation: "EdgeLocation",
        peerEdgeLocation: "PeerEdgeLocation",
        routingPolicyDirection: "RoutingPolicyDirection",
        segmentName: "SegmentName",
        networkFunctionGroupName: "NetworkFunctionGroupName",
        attachmentId: "AttachmentId",
        cidr: "Cidr",
        routingPolicyAssociationDetails: "RoutingPolicyAssociationDetails",
      },
    },
    { additionalProperties: s.json() },
  );
