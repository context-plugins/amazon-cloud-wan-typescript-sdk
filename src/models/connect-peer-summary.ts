import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectPeerStateSchema, type ConnectPeerState } from "./connect-peer-state.js";
import { tagSchema, type Tag } from "./tag.js";

export type ConnectPeerSummary = {
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** The ID of a Connect peer attachment. */
  connectAttachmentId?: string;
  /** The ID of a Connect peer. */
  connectPeerId?: string;
  /** The Region where the edge is located. */
  edgeLocation?: string;
  /** The state of a Connect peer. */
  connectPeerState?: ConnectPeerState;
  /** The timestamp when a Connect peer was created. */
  createdAt?: Date;
  /** The list of key-value tags associated with the Connect peer summary. */
  tags?: Tag[];
  /** The subnet ARN for the Connect peer summary. */
  subnetArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectPeerSummarySchema: Schema<ConnectPeerSummary> = s.object<ConnectPeerSummary>(
  {
    coreNetworkId: s.optional(s.string()),
    connectAttachmentId: s.optional(s.string()),
    connectPeerId: s.optional(s.string()),
    edgeLocation: s.optional(s.string()),
    connectPeerState: s.optional(s.lazy(() => connectPeerStateSchema)),
    createdAt: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    subnetArn: s.optional(s.string()),
    _keysMap: {
      coreNetworkId: "CoreNetworkId",
      connectAttachmentId: "ConnectAttachmentId",
      connectPeerId: "ConnectPeerId",
      edgeLocation: "EdgeLocation",
      connectPeerState: "ConnectPeerState",
      createdAt: "CreatedAt",
      tags: "Tags",
      subnetArn: "SubnetArn",
    },
  },
  { additionalProperties: s.json() },
);
