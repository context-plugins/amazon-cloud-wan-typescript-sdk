import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Relationship = {
  /** The ARN of the resource. */
  from?: string;
  /** The ARN of the resource. */
  to?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipSchema: Schema<Relationship> = s.object<Relationship>(
  {
    from: s.optional(s.string()),
    to: s.optional(s.string()),
    _keysMap: {
      from: "From",
      to: "To",
    },
  },
  { additionalProperties: s.json() },
);
