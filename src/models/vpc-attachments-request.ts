import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  natGatewaySupportVpcAttachmentsRequestSchema,
  type NatGatewaySupportVpcAttachmentsRequest,
} from "./nat-gateway-support-vpc-attachments-request.js";
import { natRuleRequestSchema, type NatRuleRequest } from "./nat-rule-request.js";
import { tagSchema, type Tag } from "./tag.js";
import { vpcOptionsSchema, type VpcOptions } from "./vpc-options.js";

export type VpcAttachmentsRequest = {
  /** The ID of a core network for the VPC attachment. */
  coreNetworkId: string;
  /** The ARN of the VPC. */
  vpcArn: string;
  /** The subnet ARN of the VPC attachment. */
  subnetArns: string[];
  options?: VpcOptions;
  /** The routing policy label to apply to the VPC attachment for traffic routing decisions. */
  routingPolicyLabel?: string;
  /**
   * Specifies whether to enable NAT gateway support on the VPC attachment. To enable NAT gateway
   * support, you must also specify at least one NAT rule. If you don't specify a value, NAT gateway
   * support is disabled. Only the core network owner can configure NAT on an attachment.
   */
  natGatewaySupport?: NatGatewaySupportVpcAttachmentsRequest;
  /** The NAT rules for the VPC attachment, up to 50 rules. */
  natGatewayRules?: NatRuleRequest[];
  /** The key-value tags associated with the request. */
  tags?: Tag[];
  /** The client token associated with the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcAttachmentsRequestSchema: Schema<VpcAttachmentsRequest> = s.object<VpcAttachmentsRequest>(
  {
    coreNetworkId: s.string(),
    vpcArn: s.string(),
    subnetArns: s.array(s.string()),
    options: s.optional(s.lazy(() => vpcOptionsSchema)),
    routingPolicyLabel: s.optional(s.string()),
    natGatewaySupport: s.optional(s.lazy(() => natGatewaySupportVpcAttachmentsRequestSchema)),
    natGatewayRules: s.optional(s.array(s.lazy(() => natRuleRequestSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    clientToken: s.optional(s.string()),
    _keysMap: {
      coreNetworkId: "CoreNetworkId",
      vpcArn: "VpcArn",
      subnetArns: "SubnetArns",
      options: "Options",
      routingPolicyLabel: "RoutingPolicyLabel",
      natGatewaySupport: "NatGatewaySupport",
      natGatewayRules: "NatGatewayRules",
      tags: "Tags",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
