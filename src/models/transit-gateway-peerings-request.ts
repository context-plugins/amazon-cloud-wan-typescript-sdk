import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TransitGatewayPeeringsRequest = {
  /** The ID of a core network. */
  coreNetworkId: string;
  /** The ARN of the transit gateway for the peering request. */
  transitGatewayArn: string;
  /** The list of key-value tags associated with the request. */
  tags?: Tag[];
  /** The client token associated with the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPeeringsRequestSchema: Schema<TransitGatewayPeeringsRequest> =
  s.object<TransitGatewayPeeringsRequest>(
    {
      coreNetworkId: s.string(),
      transitGatewayArn: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        transitGatewayArn: "TransitGatewayArn",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
