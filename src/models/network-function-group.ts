import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkFunctionGroup = {
  /** The name of the network function group. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkFunctionGroupSchema: Schema<NetworkFunctionGroup> = s.object<NetworkFunctionGroup>(
  {
    name: s.optional(s.string()),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
