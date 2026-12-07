import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalNetworksConnectPeerAssociationsRequest = {
  /** The ID of the Connect peer. */
  connectPeerId: string;
  /** The ID of the device. */
  deviceId: string;
  /** The ID of the link. */
  linkId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksConnectPeerAssociationsRequestSchema: Schema<GlobalNetworksConnectPeerAssociationsRequest> =
  s.object<GlobalNetworksConnectPeerAssociationsRequest>(
    {
      connectPeerId: s.string(),
      deviceId: s.string(),
      linkId: s.optional(s.string()),
      _keysMap: {
        connectPeerId: "ConnectPeerId",
        deviceId: "DeviceId",
        linkId: "LinkId",
      },
    },
    { additionalProperties: s.json() },
  );
