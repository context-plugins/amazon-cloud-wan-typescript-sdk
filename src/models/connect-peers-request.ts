import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bgpOptionsSchema, type BgpOptions } from "./bgp-options.js";
import { tagSchema, type Tag } from "./tag.js";

export type ConnectPeersRequest = {
  /** The ID of the connection attachment. */
  connectAttachmentId: string;
  /** A Connect peer core network address. This only applies only when the protocol is GRE. */
  coreNetworkAddress?: string;
  /** The Connect peer address. */
  peerAddress: string;
  bgpOptions?: BgpOptions;
  /** The inside IP addresses used for BGP peering. */
  insideCidrBlocks?: string[];
  /** The tags associated with the peer request. */
  tags?: Tag[];
  /** The client token associated with the request. */
  clientToken?: string;
  /** The subnet ARN for the Connect peer. This only applies only when the protocol is NO_ENCAP. */
  subnetArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectPeersRequestSchema: Schema<ConnectPeersRequest> = s.object<ConnectPeersRequest>(
  {
    connectAttachmentId: s.string(),
    coreNetworkAddress: s.optional(s.string()),
    peerAddress: s.string(),
    bgpOptions: s.optional(s.lazy(() => bgpOptionsSchema)),
    insideCidrBlocks: s.optional(s.array(s.string())),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    clientToken: s.optional(s.string()),
    subnetArn: s.optional(s.string()),
    _keysMap: {
      connectAttachmentId: "ConnectAttachmentId",
      coreNetworkAddress: "CoreNetworkAddress",
      peerAddress: "PeerAddress",
      bgpOptions: "BgpOptions",
      insideCidrBlocks: "InsideCidrBlocks",
      tags: "Tags",
      clientToken: "ClientToken",
      subnetArn: "SubnetArn",
    },
  },
  { additionalProperties: s.json() },
);
