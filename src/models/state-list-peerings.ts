import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateListPeerings = {
  Creating: "CREATING",
  Failed: "FAILED",
  Available: "AVAILABLE",
  Deleting: "DELETING",
} as const;
export type StateListPeerings = (typeof StateListPeerings)[keyof typeof StateListPeerings] | (string & {});

export const stateListPeeringsSchema: EnumSchema<StateListPeerings> =
  s.enumOf<StateListPeerings>(StateListPeerings);
