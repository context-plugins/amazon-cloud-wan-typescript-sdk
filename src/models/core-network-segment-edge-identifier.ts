import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoreNetworkSegmentEdgeIdentifier = {
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** The name of the segment edge. */
  segmentName?: string;
  /** The Region where the segment edge is located. */
  edgeLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkSegmentEdgeIdentifierSchema: Schema<CoreNetworkSegmentEdgeIdentifier> =
  s.object<CoreNetworkSegmentEdgeIdentifier>(
    {
      coreNetworkId: s.optional(s.string()),
      segmentName: s.optional(s.string()),
      edgeLocation: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        segmentName: "SegmentName",
        edgeLocation: "EdgeLocation",
      },
    },
    { additionalProperties: s.json() },
  );
