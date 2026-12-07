import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bandwidthSchema, type Bandwidth } from "./bandwidth.js";

export type GlobalNetworksLinksRequestUpdateLink = {
  /** A description of the link. Constraints: Maximum length of 256 characters. */
  description?: string;
  /** The type of the link. Constraints: Maximum length of 128 characters. */
  type?: string;
  bandwidth?: Bandwidth;
  /** The provider of the link. Constraints: Maximum length of 128 characters. */
  provider?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksLinksRequestUpdateLinkSchema: Schema<GlobalNetworksLinksRequestUpdateLink> =
  s.object<GlobalNetworksLinksRequestUpdateLink>(
    {
      description: s.optional(s.string()),
      type: s.optional(s.string()),
      bandwidth: s.optional(s.lazy(() => bandwidthSchema)),
      provider: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        type: "Type",
        bandwidth: "Bandwidth",
        provider: "Provider",
      },
    },
    { additionalProperties: s.json() },
  );
