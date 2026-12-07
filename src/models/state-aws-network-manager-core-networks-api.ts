import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of a core network. */
export const StateAwsNetworkManagerCoreNetworksApi = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
} as const;
export type StateAwsNetworkManagerCoreNetworksApi =
  | (typeof StateAwsNetworkManagerCoreNetworksApi)[keyof typeof StateAwsNetworkManagerCoreNetworksApi]
  | (string & {});

export const stateAwsNetworkManagerCoreNetworksApiSchema: EnumSchema<StateAwsNetworkManagerCoreNetworksApi> =
  s.enumOf<StateAwsNetworkManagerCoreNetworksApi>(StateAwsNetworkManagerCoreNetworksApi);
