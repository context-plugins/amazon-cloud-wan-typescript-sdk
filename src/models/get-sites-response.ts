import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { siteSchema, type Site } from "./site.js";

export type GetSitesResponse = {
  /** The sites. */
  sites?: Site[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSitesResponseSchema: Schema<GetSitesResponse> = s.object<GetSitesResponse>(
  {
    sites: s.optional(s.array(s.lazy(() => siteSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      sites: "Sites",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
