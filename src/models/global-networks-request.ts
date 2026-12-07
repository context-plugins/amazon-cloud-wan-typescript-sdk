import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type GlobalNetworksRequest = {
  /** A description of the global network. Constraints: Maximum length of 256 characters. */
  description?: string;
  /** The tags to apply to the resource during creation. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksRequestSchema: Schema<GlobalNetworksRequest> = s.object<GlobalNetworksRequest>(
  {
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      description: "Description",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
