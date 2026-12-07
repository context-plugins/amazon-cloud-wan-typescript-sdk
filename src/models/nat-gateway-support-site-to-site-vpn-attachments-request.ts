import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to enable NAT gateway support on the Site-to-Site VPN attachment. To enable NAT
 * gateway support, you must also specify at least one NAT rule. If you don't specify a value, NAT
 * gateway support is disabled. Only the core network owner can configure NAT on an attachment.
 */
export const NatGatewaySupportSiteToSiteVpnAttachmentsRequest = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type NatGatewaySupportSiteToSiteVpnAttachmentsRequest =
  | (typeof NatGatewaySupportSiteToSiteVpnAttachmentsRequest)[keyof typeof NatGatewaySupportSiteToSiteVpnAttachmentsRequest]
  | (string & {});

export const natGatewaySupportSiteToSiteVpnAttachmentsRequestSchema: EnumSchema<NatGatewaySupportSiteToSiteVpnAttachmentsRequest> =
  s.enumOf<NatGatewaySupportSiteToSiteVpnAttachmentsRequest>(
    NatGatewaySupportSiteToSiteVpnAttachmentsRequest,
  );
