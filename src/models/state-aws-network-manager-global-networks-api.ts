import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the global network. */
export const StateAwsNetworkManagerGlobalNetworksApi = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StateAwsNetworkManagerGlobalNetworksApi =
  | (typeof StateAwsNetworkManagerGlobalNetworksApi)[keyof typeof StateAwsNetworkManagerGlobalNetworksApi]
  | (string & {});

export const stateAwsNetworkManagerGlobalNetworksApiSchema: EnumSchema<StateAwsNetworkManagerGlobalNetworksApi> =
  s.enumOf<StateAwsNetworkManagerGlobalNetworksApi>(StateAwsNetworkManagerGlobalNetworksApi);
