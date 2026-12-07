import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of a core network. */
export const StateCoreNetworkSummary = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
} as const;
export type StateCoreNetworkSummary =
  | (typeof StateCoreNetworkSummary)[keyof typeof StateCoreNetworkSummary]
  | (string & {});

export const stateCoreNetworkSummarySchema: EnumSchema<StateCoreNetworkSummary> =
  s.enumOf<StateCoreNetworkSummary>(StateCoreNetworkSummary);
