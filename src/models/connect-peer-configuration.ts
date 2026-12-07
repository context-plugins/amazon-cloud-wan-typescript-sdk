import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectPeerBgpConfigurationSchema,
  type ConnectPeerBgpConfiguration,
} from "./connect-peer-bgp-configuration.js";
import { protocolSchema, type Protocol } from "./protocol.js";

export type ConnectPeerConfiguration = {
  /** The IP address of a core network. */
  coreNetworkAddress?: string;
  /** The IP address of the Connect peer. */
  peerAddress?: string;
  /** The inside IP addresses used for a Connect peer configuration. */
  insideCidrBlocks?: string[];
  /** The protocol used for a Connect peer configuration. */
  protocol?: Protocol;
  /** The Connect peer BGP configurations. */
  bgpConfigurations?: ConnectPeerBgpConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectPeerConfigurationSchema: Schema<ConnectPeerConfiguration> =
  s.object<ConnectPeerConfiguration>(
    {
      coreNetworkAddress: s.optional(s.string()),
      peerAddress: s.optional(s.string()),
      insideCidrBlocks: s.optional(s.array(s.string())),
      protocol: s.optional(s.lazy(() => protocolSchema)),
      bgpConfigurations: s.optional(s.array(s.lazy(() => connectPeerBgpConfigurationSchema))),
      _keysMap: {
        coreNetworkAddress: "CoreNetworkAddress",
        peerAddress: "PeerAddress",
        insideCidrBlocks: "InsideCidrBlocks",
        protocol: "Protocol",
        bgpConfigurations: "BgpConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
