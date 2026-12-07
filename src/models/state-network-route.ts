import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The route state. The possible values are active and blackhole. */
export const StateNetworkRoute = {
  Active: "ACTIVE",
  Blackhole: "BLACKHOLE",
} as const;
export type StateNetworkRoute = (typeof StateNetworkRoute)[keyof typeof StateNetworkRoute] | (string & {});

export const stateNetworkRouteSchema: EnumSchema<StateNetworkRoute> =
  s.enumOf<StateNetworkRoute>(StateNetworkRoute);
