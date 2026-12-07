import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { peeringSchema, type Peering } from "./peering.js";

export type DeletePeeringResponse = {
  peering?: Peering;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePeeringResponseSchema: Schema<DeletePeeringResponse> = s.object<DeletePeeringResponse>(
  {
    peering: s.optional(s.lazy(() => peeringSchema)),
    _keysMap: {
      peering: "Peering",
    },
  },
  { additionalProperties: s.json() },
);
