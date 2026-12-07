import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsNetworkManagerConnectionsApiSchema,
  type StateAwsNetworkManagerConnectionsApi,
} from "./state-aws-network-manager-connections-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type Connection = {
  /** The ID of the connection. */
  connectionId?: string;
  /** The Amazon Resource Name (ARN) of the connection. */
  connectionArn?: string;
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The ID of the first device in the connection. */
  deviceId?: string;
  /** The ID of the second device in the connection. */
  connectedDeviceId?: string;
  /** The ID of the link for the first device in the connection. */
  linkId?: string;
  /** The ID of the link for the second device in the connection. */
  connectedLinkId?: string;
  /** The description of the connection. */
  description?: string;
  /** The date and time that the connection was created. */
  createdAt?: Date;
  /** The state of the connection. */
  state?: StateAwsNetworkManagerConnectionsApi;
  /** The tags for the connection. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionSchema: Schema<Connection> = s.object<Connection>(
  {
    connectionId: s.optional(s.string()),
    connectionArn: s.optional(s.string()),
    globalNetworkId: s.optional(s.string()),
    deviceId: s.optional(s.string()),
    connectedDeviceId: s.optional(s.string()),
    linkId: s.optional(s.string()),
    connectedLinkId: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateAwsNetworkManagerConnectionsApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      connectionId: "ConnectionId",
      connectionArn: "ConnectionArn",
      globalNetworkId: "GlobalNetworkId",
      deviceId: "DeviceId",
      connectedDeviceId: "ConnectedDeviceId",
      linkId: "LinkId",
      connectedLinkId: "ConnectedLinkId",
      description: "Description",
      createdAt: "CreatedAt",
      state: "State",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
