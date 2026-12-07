import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  natGatewaySupportUpdateAttachmentNatConfigurationResponseSchema,
  type NatGatewaySupportUpdateAttachmentNatConfigurationResponse,
} from "./nat-gateway-support-update-attachment-nat-configuration-response.js";
import { natRuleSchema, type NatRule } from "./nat-rule.js";

export type UpdateAttachmentNatConfigurationResponse = {
  /** The ID of the attachment. */
  attachmentId?: string;
  /**
   * The state of NAT gateway support on the attachment. The transitional states ENABLING and
   * DISABLING change to ENABLED or DISABLED after the update is applied. The state is
   * PENDING_ATTACHMENT_ACCEPTANCE when NAT gateway support is enabled on an attachment that is
   * pending acceptance.
   */
  natGatewaySupport?: NatGatewaySupportUpdateAttachmentNatConfigurationResponse;
  /**
   * Indicates whether the core network installs system routes for the NAT CIDR blocks of the
   * attachment's NAT rules.
   */
  natSystemRouteSupport?: boolean;
  /** The NAT rules of the attachment, including rules that are being deleted. */
  natGatewayRules?: NatRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAttachmentNatConfigurationResponseSchema: Schema<UpdateAttachmentNatConfigurationResponse> =
  s.object<UpdateAttachmentNatConfigurationResponse>(
    {
      attachmentId: s.optional(s.string()),
      natGatewaySupport: s.optional(
        s.lazy(() => natGatewaySupportUpdateAttachmentNatConfigurationResponseSchema),
      ),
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
