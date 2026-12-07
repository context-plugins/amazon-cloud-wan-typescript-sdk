import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkSchema, type Link } from "./link.js";

export type CreateLinkResponse = {
  link?: Link;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLinkResponseSchema: Schema<CreateLinkResponse> = s.object<CreateLinkResponse>(
  {
    link: s.optional(s.lazy(() => linkSchema)),
    _keysMap: {
      link: "Link",
    },
  },
  { additionalProperties: s.json() },
);
