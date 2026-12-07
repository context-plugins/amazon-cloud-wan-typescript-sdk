import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EdgeOverride = {
  /** The list of edge locations. */
  edgeSets?: string[][];
  /** The edge that should be used when overriding the current edge order. */
  useEdge?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const edgeOverrideSchema: Schema<EdgeOverride> = s.object<EdgeOverride>(
  {
    edgeSets: s.optional(s.array(s.array(s.string()))),
    useEdge: s.optional(s.string()),
    _keysMap: {
      edgeSets: "EdgeSets",
      useEdge: "UseEdge",
    },
  },
  { additionalProperties: s.json() },
);
