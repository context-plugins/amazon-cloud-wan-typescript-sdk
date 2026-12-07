import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkSchema, type Link } from "./link.js";

export type DeleteLinkResponse = {
  link?: Link;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLinkResponseSchema: Schema<DeleteLinkResponse> = s.object<DeleteLinkResponse>(
  {
    link: s.optional(s.lazy(() => linkSchema)),
    _keysMap: {
      link: "Link",
    },
  },
  { additionalProperties: s.json() },
);
