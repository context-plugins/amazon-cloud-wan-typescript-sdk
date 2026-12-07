import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalNetworksTransitGatewayConnectPeerAssociationsRequest = {
  /** The Amazon Resource Name (ARN) of the Connect peer. */
  transitGatewayConnectPeerArn: string;
  /** The ID of the device. */
  deviceId: string;
  /** The ID of the link. */
  linkId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksTransitGatewayConnectPeerAssociationsRequestSchema: Schema<GlobalNetworksTransitGatewayConnectPeerAssociationsRequest> =
  s.object<GlobalNetworksTransitGatewayConnectPeerAssociationsRequest>(
    {
      transitGatewayConnectPeerArn: s.string(),
      deviceId: s.string(),
      linkId: s.optional(s.string()),
      _keysMap: {
        transitGatewayConnectPeerArn: "TransitGatewayConnectPeerArn",
        deviceId: "DeviceId",
        linkId: "LinkId",
      },
    },
    { additionalProperties: s.json() },
  );
