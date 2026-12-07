import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to enable NAT gateway support on the Connect attachment. NAT is supported only
 * on Connect attachments that use the GRE tunnel protocol. Tunnel-less Connect attachments aren't
 * supported. To enable NAT gateway support, you must also specify at least one NAT rule. If you
 * don't specify a value, NAT gateway support is disabled. Only the core network owner can configure
 * NAT on an attachment.
 */
export const NatGatewaySupportConnectAttachmentsRequest = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type NatGatewaySupportConnectAttachmentsRequest =
  | (typeof NatGatewaySupportConnectAttachmentsRequest)[keyof typeof NatGatewaySupportConnectAttachmentsRequest]
  | (string & {});

export const natGatewaySupportConnectAttachmentsRequestSchema: EnumSchema<NatGatewaySupportConnectAttachmentsRequest> =
  s.enumOf<NatGatewaySupportConnectAttachmentsRequest>(NatGatewaySupportConnectAttachmentsRequest);
