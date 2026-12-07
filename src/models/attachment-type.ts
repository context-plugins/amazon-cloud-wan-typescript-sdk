import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of attachment. */
export const AttachmentType = {
  Connect: "CONNECT",
  SiteToSiteVpn: "SITE_TO_SITE_VPN",
  Vpc: "VPC",
  DirectConnectGateway: "DIRECT_CONNECT_GATEWAY",
  TransitGatewayRouteTable: "TRANSIT_GATEWAY_ROUTE_TABLE",
} as const;
export type AttachmentType = (typeof AttachmentType)[keyof typeof AttachmentType] | (string & {});

export const attachmentTypeSchema: EnumSchema<AttachmentType> = s.enumOf<AttachmentType>(AttachmentType);
