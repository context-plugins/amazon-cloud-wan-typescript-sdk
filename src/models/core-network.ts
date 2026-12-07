import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreNetworkEdgeSchema, type CoreNetworkEdge } from "./core-network-edge.js";
import {
  coreNetworkNetworkFunctionGroupSchema,
  type CoreNetworkNetworkFunctionGroup,
} from "./core-network-network-function-group.js";
import { coreNetworkSegmentSchema, type CoreNetworkSegment } from "./core-network-segment.js";
import {
  stateAwsNetworkManagerCoreNetworksApiSchema,
  type StateAwsNetworkManagerCoreNetworksApi,
} from "./state-aws-network-manager-core-networks-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CoreNetwork = {
  /** The ID of the global network that your core network is a part of. */
  globalNetworkId?: string;
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** The ARN of a core network. */
  coreNetworkArn?: string;
  /** The description of a core network. */
  description?: string;
  /** The timestamp when a core network was created. */
  createdAt?: Date;
  /** The current state of a core network. */
  state?: StateAwsNetworkManagerCoreNetworksApi;
  /** The segments within a core network. */
  segments?: CoreNetworkSegment[];
  /** The network function groups associated with a core network. */
  networkFunctionGroups?: CoreNetworkNetworkFunctionGroup[];
  /** The edges within a core network. */
  edges?: CoreNetworkEdge[];
  /** The list of key-value tags associated with a core network. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkSchema: Schema<CoreNetwork> = s.object<CoreNetwork>(
  {
    globalNetworkId: s.optional(s.string()),
    coreNetworkId: s.optional(s.string()),
    coreNetworkArn: s.optional(s.string()),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateAwsNetworkManagerCoreNetworksApiSchema)),
    segments: s.optional(s.array(s.lazy(() => coreNetworkSegmentSchema))),
    networkFunctionGroups: s.optional(s.array(s.lazy(() => coreNetworkNetworkFunctionGroupSchema))),
    edges: s.optional(s.array(s.lazy(() => coreNetworkEdgeSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      globalNetworkId: "GlobalNetworkId",
      coreNetworkId: "CoreNetworkId",
      coreNetworkArn: "CoreNetworkArn",
      description: "Description",
      createdAt: "CreatedAt",
      state: "State",
      segments: "Segments",
      networkFunctionGroups: "NetworkFunctionGroups",
      edges: "Edges",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
