import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to enable NAT gateway support on the Direct Connect gateway attachment. To
 * enable NAT gateway support, you must also specify at least one NAT rule. If you don't specify a
 * value, NAT gateway support is disabled. Only the core network owner can configure NAT on an
 * attachment.
 */
export const NatGatewaySupportDirectConnectGatewayAttachmentsRequest = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type NatGatewaySupportDirectConnectGatewayAttachmentsRequest =
  | (typeof NatGatewaySupportDirectConnectGatewayAttachmentsRequest)[keyof typeof NatGatewaySupportDirectConnectGatewayAttachmentsRequest]
  | (string & {});

export const natGatewaySupportDirectConnectGatewayAttachmentsRequestSchema: EnumSchema<NatGatewaySupportDirectConnectGatewayAttachmentsRequest> =
  s.enumOf<NatGatewaySupportDirectConnectGatewayAttachmentsRequest>(
    NatGatewaySupportDirectConnectGatewayAttachmentsRequest,
  );
