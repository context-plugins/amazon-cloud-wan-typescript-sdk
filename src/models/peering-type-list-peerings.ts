import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PeeringTypeListPeerings = {
  TransitGateway: "TRANSIT_GATEWAY",
} as const;
export type PeeringTypeListPeerings =
  | (typeof PeeringTypeListPeerings)[keyof typeof PeeringTypeListPeerings]
  | (string & {});

export const peeringTypeListPeeringsSchema: EnumSchema<PeeringTypeListPeerings> =
  s.enumOf<PeeringTypeListPeerings>(PeeringTypeListPeerings);
