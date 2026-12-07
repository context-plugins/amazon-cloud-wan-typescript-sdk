import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the peering connection. */
export const StatePeering = {
  Creating: "CREATING",
  Failed: "FAILED",
  Available: "AVAILABLE",
  Deleting: "DELETING",
} as const;
export type StatePeering = (typeof StatePeering)[keyof typeof StatePeering] | (string & {});

export const statePeeringSchema: EnumSchema<StatePeering> = s.enumOf<StatePeering>(StatePeering);
