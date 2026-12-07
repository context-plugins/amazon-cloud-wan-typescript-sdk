import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApiSchema,
  type StateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApi,
} from "./state-aws-network-manager-transit-gateway-connect-peer-associations-api.js";

export type TransitGatewayConnectPeerAssociation = {
  /** The Amazon Resource Name (ARN) of the transit gateway Connect peer. */
  transitGatewayConnectPeerArn?: string;
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The ID of the device. */
  deviceId?: string;
  /** The ID of the link. */
  linkId?: string;
  /** The state of the association. */
  state?: StateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayConnectPeerAssociationSchema: Schema<TransitGatewayConnectPeerAssociation> =
  s.object<TransitGatewayConnectPeerAssociation>(
    {
      transitGatewayConnectPeerArn: s.optional(s.string()),
      globalNetworkId: s.optional(s.string()),
      deviceId: s.optional(s.string()),
      linkId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAwsNetworkManagerTransitGatewayConnectPeerAssociationsApiSchema)),
      _keysMap: {
        transitGatewayConnectPeerArn: "TransitGatewayConnectPeerArn",
        globalNetworkId: "GlobalNetworkId",
        deviceId: "DeviceId",
        linkId: "LinkId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
