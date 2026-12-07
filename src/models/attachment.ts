import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentErrorSchema, type AttachmentError } from "./attachment-error.js";
import { attachmentTypeSchema, type AttachmentType } from "./attachment-type.js";
import { natGatewaySupportSchema, type NatGatewaySupport } from "./nat-gateway-support.js";
import {
  proposedNetworkFunctionGroupChangeSchema,
  type ProposedNetworkFunctionGroupChange,
} from "./proposed-network-function-group-change.js";
import { proposedSegmentChangeSchema, type ProposedSegmentChange } from "./proposed-segment-change.js";
import {
  stateAwsNetworkManagerDirectConnectGatewayAttachmentsApiSchema,
  type StateAwsNetworkManagerDirectConnectGatewayAttachmentsApi,
} from "./state-aws-network-manager-direct-connect-gateway-attachments-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type Attachment = {
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** The ARN of a core network. */
  coreNetworkArn?: string;
  /** The ID of the attachment. */
  attachmentId?: string;
  /** The ID of the attachment account owner. */
  ownerAccountId?: string;
  /** The type of attachment. */
  attachmentType?: AttachmentType;
  /** The state of the attachment. */
  state?: StateAwsNetworkManagerDirectConnectGatewayAttachmentsApi;
  /**
   * The Region where the edge is located. This is returned for all attachment types except a Direct
   * Connect gateway attachment, which instead returns EdgeLocations.
   */
  edgeLocation?: string;
  /**
   * The edge locations that the Direct Connect gateway is associated with. This is returned only
   * for Direct Connect gateway attachments. All other attachment types retrun EdgeLocation.
   */
  edgeLocations?: string[];
  /** The attachment resource ARN. */
  resourceArn?: string;
  /** The policy rule number associated with the attachment. */
  attachmentPolicyRuleNumber?: number;
  /** The name of the segment attachment. */
  segmentName?: string;
  /** The name of the network function group. */
  networkFunctionGroupName?: string;
  /**
   * The state of NAT gateway support on the attachment. This is returned only to the core network
   * owner for attachment types that support NAT.
   */
  natGatewaySupport?: NatGatewaySupport;
  /**
   * Indicates whether the core network installs system routes for the NAT CIDR blocks of the
   * attachment's NAT rules. This is returned only to the core network owner for attachment types
   * that support NAT.
   */
  natSystemRouteSupport?: boolean;
  /** The tags associated with the attachment. */
  tags?: Tag[];
  proposedSegmentChange?: ProposedSegmentChange;
  proposedNetworkFunctionGroupChange?: ProposedNetworkFunctionGroupChange;
  /** The timestamp when the attachment was created. */
  createdAt?: Date;
  /** The timestamp when the attachment was last updated. */
  updatedAt?: Date;
  /** Describes the error associated with the attachment request. */
  lastModificationErrors?: AttachmentError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentSchema: Schema<Attachment> = s.object<Attachment>(
  {
    coreNetworkId: s.optional(s.string()),
    coreNetworkArn: s.optional(s.string()),
    attachmentId: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    attachmentType: s.optional(s.lazy(() => attachmentTypeSchema)),
    state: s.optional(s.lazy(() => stateAwsNetworkManagerDirectConnectGatewayAttachmentsApiSchema)),
    edgeLocation: s.optional(s.string()),
    edgeLocations: s.optional(s.array(s.string())),
    resourceArn: s.optional(s.string()),
    attachmentPolicyRuleNumber: s.optional(s.int()),
    segmentName: s.optional(s.string()),
    networkFunctionGroupName: s.optional(s.string()),
    natGatewaySupport: s.optional(s.lazy(() => natGatewaySupportSchema)),
    natSystemRouteSupport: s.optional(s.boolean()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    proposedSegmentChange: s.optional(s.lazy(() => proposedSegmentChangeSchema)),
    proposedNetworkFunctionGroupChange: s.optional(s.lazy(() => proposedNetworkFunctionGroupChangeSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    lastModificationErrors: s.optional(s.array(s.lazy(() => attachmentErrorSchema))),
    _keysMap: {
      coreNetworkId: "CoreNetworkId",
      coreNetworkArn: "CoreNetworkArn",
      attachmentId: "AttachmentId",
      ownerAccountId: "OwnerAccountId",
      attachmentType: "AttachmentType",
      state: "State",
      edgeLocation: "EdgeLocation",
      edgeLocations: "EdgeLocations",
      resourceArn: "ResourceArn",
      attachmentPolicyRuleNumber: "AttachmentPolicyRuleNumber",
      segmentName: "SegmentName",
      networkFunctionGroupName: "NetworkFunctionGroupName",
      natGatewaySupport: "NatGatewaySupport",
      natSystemRouteSupport: "NatSystemRouteSupport",
      tags: "Tags",
      proposedSegmentChange: "ProposedSegmentChange",
      proposedNetworkFunctionGroupChange: "ProposedNetworkFunctionGroupChange",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      lastModificationErrors: "LastModificationErrors",
    },
  },
  { additionalProperties: s.json() },
);
