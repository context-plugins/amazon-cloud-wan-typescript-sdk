import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the mode packets take for the send-via action. This is not used when the action is
 * send-to. dual-hop packets traverse attachments in both the source to the destination core network
 * edges. This mode requires that an inspection attachment must be present in all Regions of the
 * service insertion-enabled segments. For single-hop, packets traverse a single intermediate
 * inserted attachment. You can use EdgeOverride to specify a specific edge to use.
 */
export const Mode = {
  DualHop: "dual-hop",
  SingleHop: "single-hop",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
