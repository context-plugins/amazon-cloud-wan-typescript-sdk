import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Connect peer association. */
export const State = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
