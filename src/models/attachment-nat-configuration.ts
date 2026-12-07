import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  natGatewaySupportAttachmentNatConfigurationSchema,
  type NatGatewaySupportAttachmentNatConfiguration,
} from "./nat-gateway-support-attachment-nat-configuration.js";
import { natRuleSchema, type NatRule } from "./nat-rule.js";

export type AttachmentNatConfiguration = {
  /** The ID of the attachment. */
  attachmentId?: string;
  /** The state of NAT gateway support on the attachment. */
  natGatewaySupport?: NatGatewaySupportAttachmentNatConfiguration;
  /**
   * Indicates whether the core network installs system routes for the NAT CIDR blocks of the
   * attachment's NAT rules.
   */
  natSystemRouteSupport?: boolean;
  /** The NAT rules of the attachment. */
  natGatewayRules?: NatRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentNatConfigurationSchema: Schema<AttachmentNatConfiguration> =
  s.object<AttachmentNatConfiguration>(
    {
      attachmentId: s.optional(s.string()),
      natGatewaySupport: s.optional(s.lazy(() => natGatewaySupportAttachmentNatConfigurationSchema)),
      natSystemRouteSupport: s.optional(s.boolean()),
      natGatewayRules: s.optional(s.array(s.lazy(() => natRuleSchema))),
      _keysMap: {
        attachmentId: "AttachmentId",
        natGatewaySupport: "NatGatewaySupport",
        natSystemRouteSupport: "NatSystemRouteSupport",
        natGatewayRules: "NatGatewayRules",
      },
    },
    { additionalProperties: s.json() },
  );
