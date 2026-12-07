import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type GlobalNetworksConnectionsRequest = {
  /** The ID of the first device in the connection. */
  deviceId: string;
  /** The ID of the second device in the connection. */
  connectedDeviceId: string;
  /** The ID of the link for the first device. */
  linkId?: string;
  /** The ID of the link for the second device. */
  connectedLinkId?: string;
  /** A description of the connection. Length Constraints: Maximum length of 256 characters. */
  description?: string;
  /** The tags to apply to the resource during creation. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksConnectionsRequestSchema: Schema<GlobalNetworksConnectionsRequest> =
  s.object<GlobalNetworksConnectionsRequest>(
    {
      deviceId: s.string(),
      connectedDeviceId: s.string(),
      linkId: s.optional(s.string()),
      connectedLinkId: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        deviceId: "DeviceId",
        connectedDeviceId: "ConnectedDeviceId",
        linkId: "LinkId",
        connectedLinkId: "ConnectedLinkId",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
