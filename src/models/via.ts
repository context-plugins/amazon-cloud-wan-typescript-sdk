import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { edgeOverrideSchema, type EdgeOverride } from "./edge-override.js";
import { networkFunctionGroupSchema, type NetworkFunctionGroup } from "./network-function-group.js";

export type Via = {
  /** The list of network function groups associated with the service insertion action. */
  networkFunctionGroups?: NetworkFunctionGroup[];
  /** Describes any edge overrides. An edge override is a specific edge to be used for traffic. */
  withEdgeOverrides?: EdgeOverride[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viaSchema: Schema<Via> = s.object<Via>(
  {
    networkFunctionGroups: s.optional(s.array(s.lazy(() => networkFunctionGroupSchema))),
    withEdgeOverrides: s.optional(s.array(s.lazy(() => edgeOverrideSchema))),
    _keysMap: {
      networkFunctionGroups: "NetworkFunctionGroups",
      withEdgeOverrides: "WithEdgeOverrides",
    },
  },
  { additionalProperties: s.json() },
);
