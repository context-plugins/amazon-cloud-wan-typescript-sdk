import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the site. */
export const StateAwsNetworkManagerSitesApi = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StateAwsNetworkManagerSitesApi =
  | (typeof StateAwsNetworkManagerSitesApi)[keyof typeof StateAwsNetworkManagerSitesApi]
  | (string & {});

export const stateAwsNetworkManagerSitesApiSchema: EnumSchema<StateAwsNetworkManagerSitesApi> =
  s.enumOf<StateAwsNetworkManagerSitesApi>(StateAwsNetworkManagerSitesApi);
