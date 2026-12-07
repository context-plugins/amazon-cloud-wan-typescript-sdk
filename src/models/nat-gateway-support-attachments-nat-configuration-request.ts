import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to enable or disable NAT gateway support on the attachment. When you disable
 * NAT gateway support, the attachment keeps its NAT rules but doesn't apply them. To enable NAT
 * gateway support, the attachment must have at least one NAT rule, either specified in this request
 * or already configured on the attachment. If you omit this parameter, NAT gateway support is
 * unchanged.
 */
export const NatGatewaySupportAttachmentsNatConfigurationRequest = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type NatGatewaySupportAttachmentsNatConfigurationRequest =
  | (typeof NatGatewaySupportAttachmentsNatConfigurationRequest)[keyof typeof NatGatewaySupportAttachmentsNatConfigurationRequest]
  | (string & {});

export const natGatewaySupportAttachmentsNatConfigurationRequestSchema: EnumSchema<NatGatewaySupportAttachmentsNatConfigurationRequest> =
  s.enumOf<NatGatewaySupportAttachmentsNatConfigurationRequest>(
    NatGatewaySupportAttachmentsNatConfigurationRequest,
  );
