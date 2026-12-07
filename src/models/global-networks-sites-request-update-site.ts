import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";

export type GlobalNetworksSitesRequestUpdateSite = {
  /** A description of your site. Constraints: Maximum length of 256 characters. */
  description?: string;
  location?: Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksSitesRequestUpdateSiteSchema: Schema<GlobalNetworksSitesRequestUpdateSite> =
  s.object<GlobalNetworksSitesRequestUpdateSite>(
    {
      description: s.optional(s.string()),
      location: s.optional(s.lazy(() => locationSchema)),
      _keysMap: {
        description: "Description",
        location: "Location",
      },
    },
    { additionalProperties: s.json() },
  );
