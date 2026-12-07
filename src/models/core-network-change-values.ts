import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingPolicyAssociationDetailSchema,
  type RoutingPolicyAssociationDetail,
} from "./routing-policy-association-detail.js";
import { routingPolicyDirectionSchema, type RoutingPolicyDirection } from "./routing-policy-direction.js";
import { serviceInsertionActionSchema, type ServiceInsertionAction } from "./service-insertion-action.js";

export type CoreNetworkChangeValues = {
  /** The names of the segments in a core network. */
  segmentName?: string;
  /**
   * The network function group name if the change event is associated with a network function
   * group.
   */
  networkFunctionGroupName?: string;
  /** The Regions where edges are located in a core network. */
  edgeLocations?: string[];
  /** The ASN of a core network. */
  asn?: number;
  /** The IP addresses used for a core network. */
  cidr?: string;
  /** The ID of the destination. */
  destinationIdentifier?: string;
  /** The inside IP addresses used for core network change values. */
  insideCidrBlocks?: string[];
  /** The shared segments for a core network change value. */
  sharedSegments?: string[];
  /** Describes the service insertion action. */
  serviceInsertionActions?: ServiceInsertionAction[];
  /** Indicates whether Equal Cost Multipath (ECMP) is enabled for the core network. */
  vpnEcmpSupport?: boolean;
  /** Indicates whether public DNS support is supported. The default is true. */
  dnsSupport?: boolean;
  /** Indicates whether security group referencing is enabled for the core network. */
  securityGroupReferencingSupport?: boolean;
  /** The routing policy direction (inbound/outbound) in the core network change values. */
  routingPolicyDirection?: RoutingPolicyDirection;
  /** The routing policy configuration in the core network change values. */
  routingPolicy?: string;
  /** The edge locations of peers in the core network change values. */
  peerEdgeLocations?: string[];
  /** The attachment identifier in the core network change values. */
  attachmentId?: string;
  /**
   * The names of the routing policies and other association details in the core network change
   * values.
   */
  routingPolicyAssociationDetails?: RoutingPolicyAssociationDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkChangeValuesSchema: Schema<CoreNetworkChangeValues> =
  s.object<CoreNetworkChangeValues>(
    {
      segmentName: s.optional(s.string()),
      networkFunctionGroupName: s.optional(s.string()),
      edgeLocations: s.optional(s.array(s.string())),
      asn: s.optional(s.int()),
      cidr: s.optional(s.string()),
      destinationIdentifier: s.optional(s.string()),
      insideCidrBlocks: s.optional(s.array(s.string())),
      sharedSegments: s.optional(s.array(s.string())),
      serviceInsertionActions: s.optional(s.array(s.lazy(() => serviceInsertionActionSchema))),
      vpnEcmpSupport: s.optional(s.boolean()),
      dnsSupport: s.optional(s.boolean()),
      securityGroupReferencingSupport: s.optional(s.boolean()),
      routingPolicyDirection: s.optional(s.lazy(() => routingPolicyDirectionSchema)),
      routingPolicy: s.optional(s.string()),
      peerEdgeLocations: s.optional(s.array(s.string())),
      attachmentId: s.optional(s.string()),
      routingPolicyAssociationDetails: s.optional(
        s.array(s.lazy(() => routingPolicyAssociationDetailSchema)),
      ),
      _keysMap: {
        segmentName: "SegmentName",
        networkFunctionGroupName: "NetworkFunctionGroupName",
        edgeLocations: "EdgeLocations",
        asn: "Asn",
        cidr: "Cidr",
        destinationIdentifier: "DestinationIdentifier",
        insideCidrBlocks: "InsideCidrBlocks",
        sharedSegments: "SharedSegments",
        serviceInsertionActions: "ServiceInsertionActions",
        vpnEcmpSupport: "VpnEcmpSupport",
        dnsSupport: "DnsSupport",
        securityGroupReferencingSupport: "SecurityGroupReferencingSupport",
        routingPolicyDirection: "RoutingPolicyDirection",
        routingPolicy: "RoutingPolicy",
        peerEdgeLocations: "PeerEdgeLocations",
        attachmentId: "AttachmentId",
        routingPolicyAssociationDetails: "RoutingPolicyAssociationDetails",
      },
    },
    { additionalProperties: s.json() },
  );
