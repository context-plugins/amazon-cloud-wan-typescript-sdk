import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalNetworksConnectionsRequestUpdateConnection = {
  /** The ID of the link for the first device in the connection. */
  linkId?: string;
  /** The ID of the link for the second device in the connection. */
  connectedLinkId?: string;
  /** A description of the connection. Length Constraints: Maximum length of 256 characters. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksConnectionsRequestUpdateConnectionSchema: Schema<GlobalNetworksConnectionsRequestUpdateConnection> =
  s.object<GlobalNetworksConnectionsRequestUpdateConnection>(
    {
      linkId: s.optional(s.string()),
      connectedLinkId: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        linkId: "LinkId",
        connectedLinkId: "ConnectedLinkId",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
