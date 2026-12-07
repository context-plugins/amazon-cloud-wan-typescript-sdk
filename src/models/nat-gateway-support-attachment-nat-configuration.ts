import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of NAT gateway support on the attachment. */
export const NatGatewaySupportAttachmentNatConfiguration = {
  Enabled: "ENABLED",
  Enabling: "ENABLING",
  Disabled: "DISABLED",
  Disabling: "DISABLING",
  PendingAttachmentAcceptance: "PENDING_ATTACHMENT_ACCEPTANCE",
} as const;
export type NatGatewaySupportAttachmentNatConfiguration =
  | (typeof NatGatewaySupportAttachmentNatConfiguration)[keyof typeof NatGatewaySupportAttachmentNatConfiguration]
  | (string & {});

export const natGatewaySupportAttachmentNatConfigurationSchema: EnumSchema<NatGatewaySupportAttachmentNatConfiguration> =
  s.enumOf<NatGatewaySupportAttachmentNatConfiguration>(NatGatewaySupportAttachmentNatConfiguration);
