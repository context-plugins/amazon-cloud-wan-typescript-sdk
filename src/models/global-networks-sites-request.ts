import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";
import { tagSchema, type Tag } from "./tag.js";

export type GlobalNetworksSitesRequest = {
  /** A description of your site. Constraints: Maximum length of 256 characters. */
  description?: string;
  location?: Location;
  /** The tags to apply to the resource during creation. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksSitesRequestSchema: Schema<GlobalNetworksSitesRequest> =
  s.object<GlobalNetworksSitesRequest>(
    {
      description: s.optional(s.string()),
      location: s.optional(s.lazy(() => locationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        description: "Description",
        location: "Location",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
