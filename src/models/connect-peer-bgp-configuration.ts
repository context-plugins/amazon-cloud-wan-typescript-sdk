import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectPeerBgpConfiguration = {
  /** The ASN of the Coret Network. */
  coreNetworkAsn?: number;
  /** The ASN of the Connect peer. */
  peerAsn?: number;
  /** The address of a core network. */
  coreNetworkAddress?: string;
  /** The address of a core network Connect peer. */
  peerAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectPeerBgpConfigurationSchema: Schema<ConnectPeerBgpConfiguration> =
  s.object<ConnectPeerBgpConfiguration>(
    {
      coreNetworkAsn: s.optional(s.int()),
      peerAsn: s.optional(s.int()),
      coreNetworkAddress: s.optional(s.string()),
      peerAddress: s.optional(s.string()),
      _keysMap: {
        coreNetworkAsn: "CoreNetworkAsn",
        peerAsn: "PeerAsn",
        coreNetworkAddress: "CoreNetworkAddress",
        peerAddress: "PeerAddress",
      },
    },
    { additionalProperties: s.json() },
  );
