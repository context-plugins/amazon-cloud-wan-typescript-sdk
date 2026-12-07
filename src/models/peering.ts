import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { peeringErrorSchema, type PeeringError } from "./peering-error.js";
import { peeringTypeSchema, type PeeringType } from "./peering-type.js";
import { statePeeringSchema, type StatePeering } from "./state-peering.js";
import { tagSchema, type Tag } from "./tag.js";

export type Peering = {
  /** The ID of the core network for the peering request. */
  coreNetworkId?: string;
  /** The ARN of a core network. */
  coreNetworkArn?: string;
  /** The ID of the peering attachment. */
  peeringId?: string;
  /** The ID of the account owner. */
  ownerAccountId?: string;
  /** The type of peering. This will be TRANSIT_GATEWAY. */
  peeringType?: PeeringType;
  /** The current state of the peering connection. */
  state?: StatePeering;
  /** The edge location for the peer. */
  edgeLocation?: string;
  /** The resource ARN of the peer. */
  resourceArn?: string;
  /** The list of key-value tags associated with the peering. */
  tags?: Tag[];
  /** The timestamp when the attachment peer was created. */
  createdAt?: Date;
  /** Describes the error associated with the peering request. */
  lastModificationErrors?: PeeringError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peeringSchema: Schema<Peering> = s.object<Peering>(
  {
    coreNetworkId: s.optional(s.string()),
    coreNetworkArn: s.optional(s.string()),
    peeringId: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    peeringType: s.optional(s.lazy(() => peeringTypeSchema)),
    state: s.optional(s.lazy(() => statePeeringSchema)),
    edgeLocation: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    createdAt: s.optional(s.dateTime()),
    lastModificationErrors: s.optional(s.array(s.lazy(() => peeringErrorSchema))),
    _keysMap: {
      coreNetworkId: "CoreNetworkId",
      coreNetworkArn: "CoreNetworkArn",
      peeringId: "PeeringId",
      ownerAccountId: "OwnerAccountId",
      peeringType: "PeeringType",
      state: "State",
      edgeLocation: "EdgeLocation",
      resourceArn: "ResourceArn",
      tags: "Tags",
      createdAt: "CreatedAt",
      lastModificationErrors: "LastModificationErrors",
    },
  },
  { additionalProperties: s.json() },
);
