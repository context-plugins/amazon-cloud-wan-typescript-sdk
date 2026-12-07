import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AttachmentTypeListAttachments = {
  Connect: "CONNECT",
  SiteToSiteVpn: "SITE_TO_SITE_VPN",
  Vpc: "VPC",
  DirectConnectGateway: "DIRECT_CONNECT_GATEWAY",
  TransitGatewayRouteTable: "TRANSIT_GATEWAY_ROUTE_TABLE",
} as const;
export type AttachmentTypeListAttachments =
  | (typeof AttachmentTypeListAttachments)[keyof typeof AttachmentTypeListAttachments]
  | (string & {});

export const attachmentTypeListAttachmentsSchema: EnumSchema<AttachmentTypeListAttachments> =
  s.enumOf<AttachmentTypeListAttachments>(AttachmentTypeListAttachments);
