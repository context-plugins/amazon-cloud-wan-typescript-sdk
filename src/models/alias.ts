import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether a core network policy is the current LIVE policy or the most recently submitted policy.
 */
export const Alias = {
  Live: "LIVE",
  Latest: "LATEST",
} as const;
export type Alias = (typeof Alias)[keyof typeof Alias] | (string & {});

export const aliasSchema: EnumSchema<Alias> = s.enumOf<Alias>(Alias);
