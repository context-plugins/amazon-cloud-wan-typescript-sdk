import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of NAT gateway support on the attachment. The transitional states ENABLING and
 * DISABLING change to ENABLED or DISABLED after the update is applied. The state is
 * PENDING_ATTACHMENT_ACCEPTANCE when NAT gateway support is enabled on an attachment that is
 * pending acceptance.
 */
export const NatGatewaySupportUpdateAttachmentNatConfigurationResponse = {
  Enabled: "ENABLED",
  Enabling: "ENABLING",
  Disabled: "DISABLED",
  Disabling: "DISABLING",
  PendingAttachmentAcceptance: "PENDING_ATTACHMENT_ACCEPTANCE",
} as const;
export type NatGatewaySupportUpdateAttachmentNatConfigurationResponse =
  | (typeof NatGatewaySupportUpdateAttachmentNatConfigurationResponse)[keyof typeof NatGatewaySupportUpdateAttachmentNatConfigurationResponse]
  | (string & {});

export const natGatewaySupportUpdateAttachmentNatConfigurationResponseSchema: EnumSchema<NatGatewaySupportUpdateAttachmentNatConfigurationResponse> =
  s.enumOf<NatGatewaySupportUpdateAttachmentNatConfigurationResponse>(
    NatGatewaySupportUpdateAttachmentNatConfigurationResponse,
  );
