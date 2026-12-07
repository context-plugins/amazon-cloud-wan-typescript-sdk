import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectPeerConfigurationSchema,
  type ConnectPeerConfiguration,
} from "./connect-peer-configuration.js";
import { connectPeerErrorSchema, type ConnectPeerError } from "./connect-peer-error.js";
import {
  stateAwsNetworkManagerConnectPeersApiSchema,
  type StateAwsNetworkManagerConnectPeersApi,
} from "./state-aws-network-manager-connect-peers-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type ConnectPeer = {
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** The ID of the attachment to connect. */
  connectAttachmentId?: string;
  /** The ID of the Connect peer. */
  connectPeerId?: string;
  /** The Connect peer Regions where edges are located. */
  edgeLocation?: string;
  /** The state of the Connect peer. */
  state?: StateAwsNetworkManagerConnectPeersApi;
  /** The timestamp when the Connect peer was created. */
  createdAt?: Date;
  configuration?: ConnectPeerConfiguration;
  /** The list of key-value tags associated with the Connect peer. */
  tags?: Tag[];
  /** The subnet ARN for the Connect peer. This only applies only when the protocol is NO_ENCAP. */
  subnetArn?: string;
  /** Describes the error associated with the attachment request. */
  lastModificationErrors?: ConnectPeerError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectPeerSchema: Schema<ConnectPeer> = s.object<ConnectPeer>(
  {
    coreNetworkId: s.optional(s.string()),
    connectAttachmentId: s.optional(s.string()),
    connectPeerId: s.optional(s.string()),
    edgeLocation: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAwsNetworkManagerConnectPeersApiSchema)),
    createdAt: s.optional(s.dateTime()),
    configuration: s.optional(s.lazy(() => connectPeerConfigurationSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    subnetArn: s.optional(s.string()),
    lastModificationErrors: s.optional(s.array(s.lazy(() => connectPeerErrorSchema))),
    _keysMap: {
      coreNetworkId: "CoreNetworkId",
      connectAttachmentId: "ConnectAttachmentId",
      connectPeerId: "ConnectPeerId",
      edgeLocation: "EdgeLocation",
      state: "State",
      createdAt: "CreatedAt",
      configuration: "Configuration",
      tags: "Tags",
      subnetArn: "SubnetArn",
      lastModificationErrors: "LastModificationErrors",
    },
  },
  { additionalProperties: s.json() },
);
