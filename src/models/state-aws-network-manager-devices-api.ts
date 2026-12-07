import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The device state. */
export const StateAwsNetworkManagerDevicesApi = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StateAwsNetworkManagerDevicesApi =
  | (typeof StateAwsNetworkManagerDevicesApi)[keyof typeof StateAwsNetworkManagerDevicesApi]
  | (string & {});

export const stateAwsNetworkManagerDevicesApiSchema: EnumSchema<StateAwsNetworkManagerDevicesApi> =
  s.enumOf<StateAwsNetworkManagerDevicesApi>(StateAwsNetworkManagerDevicesApi);
