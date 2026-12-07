import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  natGatewaySupportDirectConnectGatewayAttachmentsRequestSchema,
  type NatGatewaySupportDirectConnectGatewayAttachmentsRequest,
} from "./nat-gateway-support-direct-connect-gateway-attachments-request.js";
import { natRuleRequestSchema, type NatRuleRequest } from "./nat-rule-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type DirectConnectGatewayAttachmentsRequest = {
  /**
   * The ID of the Cloud WAN core network that the Direct Connect gateway attachment should be
   * attached to.
   */
  coreNetworkId: string;
  /** The ARN of the Direct Connect gateway attachment. */
  directConnectGatewayArn: string;
  /**
   * The routing policy label to apply to the Direct Connect Gateway attachment for traffic routing
   * decisions.
   */
  routingPolicyLabel?: string;
  /**
   * One or more core network edge locations that the Direct Connect gateway attachment is
   * associated with.
   */
  edgeLocations: string[];
  /**
   * Specifies whether to enable NAT gateway support on the Direct Connect gateway attachment. To
   * enable NAT gateway support, you must also specify at least one NAT rule. If you don't specify a
   * value, NAT gateway support is disabled. Only the core network owner can configure NAT on an
   * attachment.
   */
  natGatewaySupport?: NatGatewaySupportDirectConnectGatewayAttachmentsRequest;
  /**
   * Specifies whether the core network installs system routes for the NAT CIDR blocks of the
   * attachment's NAT rules. System routes have a route type of SYSTEM. NAT is applied to traffic
   * whether or not this option is enabled. The default is true.
   */
  natSystemRouteSupport?: boolean;
  /** The NAT rules for the Direct Connect gateway attachment, up to 50 rules. */
  natGatewayRules?: NatRuleRequest[];
  /** The key value tags to apply to the Direct Connect gateway attachment during creation. */
  tags?: Tag[];
  /** client token */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directConnectGatewayAttachmentsRequestSchema: Schema<DirectConnectGatewayAttachmentsRequest> =
  s.object<DirectConnectGatewayAttachmentsRequest>(
    {
      coreNetworkId: s.string(),
      directConnectGatewayArn: s.string(),
      routingPolicyLabel: s.optional(s.string()),
      edgeLocations: s.array(s.string()),
      natGatewaySupport: s.optional(
        s.lazy(() => natGatewaySupportDirectConnectGatewayAttachmentsRequestSchema),
      ),
      natSystemRouteSupport: s.optional(s.boolean()),
      natGatewayRules: s.optional(s.array(s.lazy(() => natRuleRequestSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        directConnectGatewayArn: "DirectConnectGatewayArn",
        routingPolicyLabel: "RoutingPolicyLabel",
        edgeLocations: "EdgeLocations",
        natGatewaySupport: "NatGatewaySupport",
        natSystemRouteSupport: "NatSystemRouteSupport",
        natGatewayRules: "NatGatewayRules",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
