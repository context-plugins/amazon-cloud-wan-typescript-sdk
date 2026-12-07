import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  natGatewaySupportSiteToSiteVpnAttachmentsRequestSchema,
  type NatGatewaySupportSiteToSiteVpnAttachmentsRequest,
} from "./nat-gateway-support-site-to-site-vpn-attachments-request.js";
import { natRuleRequestSchema, type NatRuleRequest } from "./nat-rule-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type SiteToSiteVpnAttachmentsRequest = {
  /** The ID of a core network where you're creating a site-to-site VPN attachment. */
  coreNetworkId: string;
  /** The ARN identifying the VPN attachment. */
  vpnConnectionArn: string;
  /**
   * The routing policy label to apply to the Site-to-Site VPN attachment for traffic routing
   * decisions.
   */
  routingPolicyLabel?: string;
  /**
   * Specifies whether to enable NAT gateway support on the Site-to-Site VPN attachment. To enable
   * NAT gateway support, you must also specify at least one NAT rule. If you don't specify a value,
   * NAT gateway support is disabled. Only the core network owner can configure NAT on an
   * attachment.
   */
  natGatewaySupport?: NatGatewaySupportSiteToSiteVpnAttachmentsRequest;
  /**
   * Specifies whether the core network installs system routes for the NAT CIDR blocks of the
   * attachment's NAT rules. System routes have a route type of SYSTEM. NAT is applied to traffic
   * whether or not this option is enabled. The default is true for VPN connections that use BGP and
   * false for VPN connections that use static routing. If the VPN connection uses static routing,
   * you must specify false or omit this parameter.
   */
  natSystemRouteSupport?: boolean;
  /** The NAT rules for the Site-to-Site VPN attachment, up to 50 rules. */
  natGatewayRules?: NatRuleRequest[];
  /** The tags associated with the request. */
  tags?: Tag[];
  /** The client token associated with the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteToSiteVpnAttachmentsRequestSchema: Schema<SiteToSiteVpnAttachmentsRequest> =
  s.object<SiteToSiteVpnAttachmentsRequest>(
    {
      coreNetworkId: s.string(),
      vpnConnectionArn: s.string(),
      routingPolicyLabel: s.optional(s.string()),
      natGatewaySupport: s.optional(s.lazy(() => natGatewaySupportSiteToSiteVpnAttachmentsRequestSchema)),
      natSystemRouteSupport: s.optional(s.boolean()),
      natGatewayRules: s.optional(s.array(s.lazy(() => natRuleRequestSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        vpnConnectionArn: "VpnConnectionArn",
        routingPolicyLabel: "RoutingPolicyLabel",
        natGatewaySupport: "NatGatewaySupport",
        natSystemRouteSupport: "NatSystemRouteSupport",
        natGatewayRules: "NatGatewayRules",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
