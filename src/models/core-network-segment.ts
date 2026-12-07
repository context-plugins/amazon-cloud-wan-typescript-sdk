import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoreNetworkSegment = {
  /** The name of a core network segment. */
  name?: string;
  /** The Regions where the edges are located. */
  edgeLocations?: string[];
  /** The shared segments of a core network. */
  sharedSegments?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkSegmentSchema: Schema<CoreNetworkSegment> = s.object<CoreNetworkSegment>(
  {
    name: s.optional(s.string()),
    edgeLocations: s.optional(s.array(s.string())),
    sharedSegments: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      edgeLocations: "EdgeLocations",
      sharedSegments: "SharedSegments",
    },
  },
  { additionalProperties: s.json() },
);
