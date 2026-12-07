import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateGlobalNetworksNetworkRoutesRequest = {
  Active: "ACTIVE",
  Blackhole: "BLACKHOLE",
} as const;
export type StateGlobalNetworksNetworkRoutesRequest =
  | (typeof StateGlobalNetworksNetworkRoutesRequest)[keyof typeof StateGlobalNetworksNetworkRoutesRequest]
  | (string & {});

export const stateGlobalNetworksNetworkRoutesRequestSchema: EnumSchema<StateGlobalNetworksNetworkRoutesRequest> =
  s.enumOf<StateGlobalNetworksNetworkRoutesRequest>(StateGlobalNetworksNetworkRoutesRequest);
