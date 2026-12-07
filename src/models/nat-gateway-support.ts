import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of NAT gateway support on the attachment. This is returned only to the core network
 * owner for attachment types that support NAT.
 */
export const NatGatewaySupport = {
  Enabled: "ENABLED",
  Enabling: "ENABLING",
  Disabled: "DISABLED",
  Disabling: "DISABLING",
  PendingAttachmentAcceptance: "PENDING_ATTACHMENT_ACCEPTANCE",
} as const;
export type NatGatewaySupport = (typeof NatGatewaySupport)[keyof typeof NatGatewaySupport] | (string & {});

export const natGatewaySupportSchema: EnumSchema<NatGatewaySupport> =
  s.enumOf<NatGatewaySupport>(NatGatewaySupport);
