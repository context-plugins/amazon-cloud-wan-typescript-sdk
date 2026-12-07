import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The routing policy direction (inbound/outbound) in the core network change values. */
export const RoutingPolicyDirection = {
  Inbound: "inbound",
  Outbound: "outbound",
} as const;
export type RoutingPolicyDirection =
  | (typeof RoutingPolicyDirection)[keyof typeof RoutingPolicyDirection]
  | (string & {});

export const routingPolicyDirectionSchema: EnumSchema<RoutingPolicyDirection> =
  s.enumOf<RoutingPolicyDirection>(RoutingPolicyDirection);
