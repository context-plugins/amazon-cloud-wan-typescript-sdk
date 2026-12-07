import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the link. */
export const StateAwsNetworkManagerLinksApi = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Updating: "UPDATING",
} as const;
export type StateAwsNetworkManagerLinksApi =
  | (typeof StateAwsNetworkManagerLinksApi)[keyof typeof StateAwsNetworkManagerLinksApi]
  | (string & {});

export const stateAwsNetworkManagerLinksApiSchema: EnumSchema<StateAwsNetworkManagerLinksApi> =
  s.enumOf<StateAwsNetworkManagerLinksApi>(StateAwsNetworkManagerLinksApi);
