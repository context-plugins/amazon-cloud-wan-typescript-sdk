import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsNetworkManagerGlobalNetworksApiSchema,
  type StateAwsNetworkManagerGlobalNetworksApi,
} from "./state-aws-network-manager-global-networks-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type GlobalNetwork = {
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The Amazon Resource Name (ARN) of the global network. */
  globalNetworkArn?: string;
  /** The description of the global network. */
  description?: string;
  /** The date and time that the global network was created. */
  createdAt?: Date;
  /** The state of the global network. */
  state?: StateAwsNetworkManagerGlobalNetworksApi;
  /** The tags for the global network. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworkSchema: Schema<GlobalNetwork> = s.object<GlobalNetwork>(
  {
    globalNetworkId: s.optional(s.string()),
    globalNetworkArn: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateAwsNetworkManagerGlobalNetworksApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      globalNetworkId: "GlobalNetworkId",
      globalNetworkArn: "GlobalNetworkArn",
      description: "Description",
      createdAt: "CreatedAt",
      state: "State",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
