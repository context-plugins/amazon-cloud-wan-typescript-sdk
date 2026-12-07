import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether a core network policy is the current policy or the most recently submitted policy. */
export const AliasCoreNetworkPolicyVersion = {
  Live: "LIVE",
  Latest: "LATEST",
} as const;
export type AliasCoreNetworkPolicyVersion =
  | (typeof AliasCoreNetworkPolicyVersion)[keyof typeof AliasCoreNetworkPolicyVersion]
  | (string & {});

export const aliasCoreNetworkPolicyVersionSchema: EnumSchema<AliasCoreNetworkPolicyVersion> =
  s.enumOf<AliasCoreNetworkPolicyVersion>(AliasCoreNetworkPolicyVersion);
