import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceInsertionSegmentsSchema,
  type ServiceInsertionSegments,
} from "./service-insertion-segments.js";

export type CoreNetworkNetworkFunctionGroup = {
  /** The name of the network function group. */
  name?: string;
  /** The core network edge locations. */
  edgeLocations?: string[];
  segments?: ServiceInsertionSegments;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkNetworkFunctionGroupSchema: Schema<CoreNetworkNetworkFunctionGroup> =
  s.object<CoreNetworkNetworkFunctionGroup>(
    {
      name: s.optional(s.string()),
      edgeLocations: s.optional(s.array(s.string())),
      segments: s.optional(s.lazy(() => serviceInsertionSegmentsSchema)),
      _keysMap: {
        name: "Name",
        edgeLocations: "EdgeLocations",
        segments: "Segments",
      },
    },
    { additionalProperties: s.json() },
  );
