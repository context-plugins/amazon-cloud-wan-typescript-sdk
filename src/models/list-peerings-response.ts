import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { peeringSchema, type Peering } from "./peering.js";

export type ListPeeringsResponse = {
  /** Lists the transit gateway peerings for the ListPeerings request. */
  peerings?: Peering[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPeeringsResponseSchema: Schema<ListPeeringsResponse> = s.object<ListPeeringsResponse>(
  {
    peerings: s.optional(s.array(s.lazy(() => peeringSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      peerings: "Peerings",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
