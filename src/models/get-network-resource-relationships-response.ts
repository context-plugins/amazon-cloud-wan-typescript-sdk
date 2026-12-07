import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relationshipSchema, type Relationship } from "./relationship.js";

export type GetNetworkResourceRelationshipsResponse = {
  /** The resource relationships. */
  relationships?: Relationship[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkResourceRelationshipsResponseSchema: Schema<GetNetworkResourceRelationshipsResponse> =
  s.object<GetNetworkResourceRelationshipsResponse>(
    {
      relationships: s.optional(s.array(s.lazy(() => relationshipSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        relationships: "Relationships",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
