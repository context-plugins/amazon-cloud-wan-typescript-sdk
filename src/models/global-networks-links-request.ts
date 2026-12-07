import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bandwidthSchema, type Bandwidth } from "./bandwidth.js";
import { tagSchema, type Tag } from "./tag.js";

export type GlobalNetworksLinksRequest = {
  /** A description of the link. Constraints: Maximum length of 256 characters. */
  description?: string;
  /**
   * The type of the link. Constraints: Maximum length of 128 characters. Cannot include the
   * following characters: | \ ^
   */
  type?: string;
  bandwidth: Bandwidth;
  /**
   * The provider of the link. Constraints: Maximum length of 128 characters. Cannot include the
   * following characters: | \ ^
   */
  provider?: string;
  /** The ID of the site. */
  siteId: string;
  /** The tags to apply to the resource during creation. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksLinksRequestSchema: Schema<GlobalNetworksLinksRequest> =
  s.object<GlobalNetworksLinksRequest>(
    {
      description: s.optional(s.string()),
      type: s.optional(s.string()),
      bandwidth: bandwidthSchema,
      provider: s.optional(s.string()),
      siteId: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        description: "Description",
        type: "Type",
        bandwidth: "Bandwidth",
        provider: "Provider",
        siteId: "SiteId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
