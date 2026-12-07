import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WhenSentTo = {
  /** The list of destination segments when the service insertion action is send-to. */
  whenSentToSegmentsList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const whenSentToSchema: Schema<WhenSentTo> = s.object<WhenSentTo>(
  {
    whenSentToSegmentsList: s.optional(s.array(s.string())),
    _keysMap: {
      whenSentToSegmentsList: "WhenSentToSegmentsList",
    },
  },
  { additionalProperties: s.json() },
);
