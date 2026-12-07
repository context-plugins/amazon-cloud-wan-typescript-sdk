import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkSchema, type Link } from "./link.js";

export type GetLinksResponse = {
  /** The links. */
  links?: Link[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLinksResponseSchema: Schema<GetLinksResponse> = s.object<GetLinksResponse>(
  {
    links: s.optional(s.array(s.lazy(() => linkSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      links: "Links",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
