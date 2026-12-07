import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  siteToSiteVpnAttachmentSchema,
  type SiteToSiteVpnAttachment,
} from "./site-to-site-vpn-attachment.js";

export type CreateSiteToSiteVpnAttachmentResponse = {
  siteToSiteVpnAttachment?: SiteToSiteVpnAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSiteToSiteVpnAttachmentResponseSchema: Schema<CreateSiteToSiteVpnAttachmentResponse> =
  s.object<CreateSiteToSiteVpnAttachmentResponse>(
    {
      siteToSiteVpnAttachment: s.optional(s.lazy(() => siteToSiteVpnAttachmentSchema)),
      _keysMap: {
        siteToSiteVpnAttachment: "SiteToSiteVpnAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
