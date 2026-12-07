import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of peering. This will be TRANSIT_GATEWAY. */
export const PeeringType = {
  TransitGateway: "TRANSIT_GATEWAY",
} as const;
export type PeeringType = (typeof PeeringType)[keyof typeof PeeringType] | (string & {});

export const peeringTypeSchema: EnumSchema<PeeringType> = s.enumOf<PeeringType>(PeeringType);
