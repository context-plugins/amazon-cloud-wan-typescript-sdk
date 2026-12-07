import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  natGatewaySupportAttachmentsNatConfigurationRequestSchema,
  type NatGatewaySupportAttachmentsNatConfigurationRequest,
} from "./nat-gateway-support-attachments-nat-configuration-request.js";
import { natRuleRequestSchema, type NatRuleRequest } from "./nat-rule-request.js";

export type AttachmentsNatConfigurationRequest = {
  /**
   * Specifies whether to enable or disable NAT gateway support on the attachment. When you disable
   * NAT gateway support, the attachment keeps its NAT rules but doesn't apply them. To enable NAT
   * gateway support, the attachment must have at least one NAT rule, either specified in this
   * request or already configured on the attachment. If you omit this parameter, NAT gateway
   * support is unchanged.
   */
  natGatewaySupport?: NatGatewaySupportAttachmentsNatConfigurationRequest;
  /**
   * Specifies whether the core network installs system routes for the NAT CIDR blocks of the
   * attachment's NAT rules. System routes have a route type of SYSTEM. NAT is applied to traffic
   * whether or not this option is enabled. If you omit this parameter, the current value is
   * unchanged.
   */
  natSystemRouteSupport?: boolean;
  /**
   * The complete set of NAT rules for the attachment, up to 50 rules. The rules that you specify
   * replace the existing rules of the attachment, matched by rule number. Existing rules that
   * aren't included in the request are deleted. To delete all NAT rules, specify an empty list. You
   * can delete all NAT rules only when NAT gateway support is disabled, or when you disable it in
   * the same request. If you omit this parameter, the existing rules are unchanged.
   */
  natGatewayRules?: NatRuleRequest[];
  /** The client token associated with the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentsNatConfigurationRequestSchema: Schema<AttachmentsNatConfigurationRequest> =
  s.object<AttachmentsNatConfigurationRequest>(
    {
      natGatewaySupport: s.optional(s.lazy(() => natGatewaySupportAttachmentsNatConfigurationRequestSchema)),
      natSystemRouteSupport: s.optional(s.boolean()),
      natGatewayRules: s.optional(s.array(s.lazy(() => natRuleRequestSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        natGatewaySupport: "NatGatewaySupport",
        natSystemRouteSupport: "NatSystemRouteSupport",
        natGatewayRules: "NatGatewayRules",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
