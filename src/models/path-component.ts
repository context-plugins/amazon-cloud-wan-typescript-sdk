import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkResourceSummarySchema, type NetworkResourceSummary } from "./network-resource-summary.js";

export type PathComponent = {
  /** The sequence number in the path. The destination is 0. */
  sequence?: number;
  resource?: NetworkResourceSummary;
  /** The destination CIDR block in the route table. */
  destinationCidrBlock?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathComponentSchema: Schema<PathComponent> = s.object<PathComponent>(
  {
    sequence: s.optional(s.int()),
    resource: s.optional(s.lazy(() => networkResourceSummarySchema)),
    destinationCidrBlock: s.optional(s.string()),
    _keysMap: {
      sequence: "Sequence",
      resource: "Resource",
      destinationCidrBlock: "DestinationCidrBlock",
    },
  },
  { additionalProperties: s.json() },
);
