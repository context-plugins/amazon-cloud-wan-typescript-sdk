import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CoreNetworksRequest = {
  /** The ID of the global network that a core network will be a part of. */
  globalNetworkId: string;
  /** The description of a core network. */
  description?: string;
  /** Key-value tags associated with a core network request. */
  tags?: Tag[];
  /** The policy document for creating a core network. */
  policyDocument?: string;
  /** The client token associated with a core network request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworksRequestSchema: Schema<CoreNetworksRequest> = s.object<CoreNetworksRequest>(
  {
    globalNetworkId: s.string(),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    policyDocument: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    _keysMap: {
      globalNetworkId: "GlobalNetworkId",
      description: "Description",
      tags: "Tags",
      policyDocument: "PolicyDocument",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
