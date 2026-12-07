import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the association. */
export const StateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApi = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type StateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApi =
  | (typeof StateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApi)[keyof typeof StateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApi]
  | (string & {});

export const stateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApiSchema: EnumSchema<StateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApi> =
  s.enumOf<StateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApi>(
    StateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApi,
  );
