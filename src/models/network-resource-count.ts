import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkResourceCount = {
  /** The resource type. */
  resourceType?: string;
  /** The resource count. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkResourceCountSchema: Schema<NetworkResourceCount> = s.object<NetworkResourceCount>(
  {
    resourceType: s.optional(s.string()),
    count: s.optional(s.int()),
    _keysMap: {
      resourceType: "ResourceType",
      count: "Count",
    },
  },
  { additionalProperties: s.json() },
);
