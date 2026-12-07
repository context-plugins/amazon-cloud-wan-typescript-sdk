import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";

export type SiteToSiteVpnAttachment = {
  attachment?: Attachment;
  /** The ARN of the site-to-site VPN attachment. */
  vpnConnectionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteToSiteVpnAttachmentSchema: Schema<SiteToSiteVpnAttachment> =
  s.object<SiteToSiteVpnAttachment>(
    {
      attachment: s.optional(s.lazy(() => attachmentSchema)),
      vpnConnectionArn: s.optional(s.string()),
      _keysMap: {
        attachment: "Attachment",
        vpnConnectionArn: "VpnConnectionArn",
      },
    },
    { additionalProperties: s.json() },
  );
