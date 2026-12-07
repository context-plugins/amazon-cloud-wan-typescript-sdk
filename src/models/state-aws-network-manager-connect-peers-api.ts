import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Connect peer. */
export const StateAwsNetworkManagerConnectPeersApi = {
  Creating: "CREATING",
  Failed: "FAILED",
  Available: "AVAILABLE",
  Deleting: "DELETING",
} as const;
export type StateAwsNetworkManagerConnectPeersApi =
  | (typeof StateAwsNetworkManagerConnectPeersApi)[keyof typeof StateAwsNetworkManagerConnectPeersApi]
  | (string & {});

export const stateAwsNetworkManagerConnectPeersApiSchema: EnumSchema<StateAwsNetworkManagerConnectPeersApi> =
  s.enumOf<StateAwsNetworkManagerConnectPeersApi>(StateAwsNetworkManagerConnectPeersApi);
