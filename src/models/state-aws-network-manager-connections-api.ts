import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the connection. */
export const StateAwsNetworkManagerConnectionsApi = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StateAwsNetworkManagerConnectionsApi =
  | (typeof StateAwsNetworkManagerConnectionsApi)[keyof typeof StateAwsNetworkManagerConnectionsApi]
  | (string & {});

export const stateAwsNetworkManagerConnectionsApiSchema: EnumSchema<StateAwsNetworkManagerConnectionsApi> =
  s.enumOf<StateAwsNetworkManagerConnectionsApi>(StateAwsNetworkManagerConnectionsApi);
