import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The routing policy direction (inbound/outbound) in a core network change event. */
export const RoutingPolicyDirectionCoreNetworkChangeEventValues = {
  Inbound: "inbound",
  Outbound: "outbound",
} as const;
export type RoutingPolicyDirectionCoreNetworkChangeEventValues =
  | (typeof RoutingPolicyDirectionCoreNetworkChangeEventValues)[keyof typeof RoutingPolicyDirectionCoreNetworkChangeEventValues]
  | (string & {});

export const routingPolicyDirectionCoreNetworkChangeEventValuesSchema: EnumSchema<RoutingPolicyDirectionCoreNetworkChangeEventValues> =
  s.enumOf<RoutingPolicyDirectionCoreNetworkChangeEventValues>(
    RoutingPolicyDirectionCoreNetworkChangeEventValues,
  );
