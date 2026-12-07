import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The association state. */
export const StateAwsNetworkManagerCustomerGatewayAssociationsApi = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StateAwsNetworkManagerCustomerGatewayAssociationsApi =
  | (typeof StateAwsNetworkManagerCustomerGatewayAssociationsApi)[keyof typeof StateAwsNetworkManagerCustomerGatewayAssociationsApi]
  | (string & {});

export const stateAwsNetworkManagerCustomerGatewayAssociationsApiSchema: EnumSchema<StateAwsNetworkManagerCustomerGatewayAssociationsApi> =
  s.enumOf<StateAwsNetworkManagerCustomerGatewayAssociationsApi>(
    StateAwsNetworkManagerCustomerGatewayAssociationsApi,
  );
