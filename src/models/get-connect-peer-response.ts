import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectPeerSchema, type ConnectPeer } from "./connect-peer.js";

export type GetConnectPeerResponse = {
  connectPeer?: ConnectPeer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectPeerResponseSchema: Schema<GetConnectPeerResponse> = s.object<GetConnectPeerResponse>(
  {
    connectPeer: s.optional(s.lazy(() => connectPeerSchema)),
    _keysMap: {
      connectPeer: "ConnectPeer",
    },
  },
  { additionalProperties: s.json() },
);
