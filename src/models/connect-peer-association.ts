import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type ConnectPeerAssociation = {
  /** The ID of the Connect peer. */
  connectPeerId?: string;
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The ID of the device to connect to. */
  deviceId?: string;
  /** The ID of the link. */
  linkId?: string;
  /** The state of the Connect peer association. */
  state?: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectPeerAssociationSchema: Schema<ConnectPeerAssociation> = s.object<ConnectPeerAssociation>(
  {
    connectPeerId: s.optional(s.string()),
    globalNetworkId: s.optional(s.string()),
    deviceId: s.optional(s.string()),
    linkId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    _keysMap: {
      connectPeerId: "ConnectPeerId",
      globalNetworkId: "GlobalNetworkId",
      deviceId: "DeviceId",
      linkId: "LinkId",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
