import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingPolicyAssociationDetail = {
  /** The names of the routing policies in the association. */
  routingPolicyNames?: string[];
  /** The names of the segments that are shared with each other in the association. */
  sharedSegments?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingPolicyAssociationDetailSchema: Schema<RoutingPolicyAssociationDetail> =
  s.object<RoutingPolicyAssociationDetail>(
    {
      routingPolicyNames: s.optional(s.array(s.string())),
      sharedSegments: s.optional(s.array(s.string())),
      _keysMap: {
        routingPolicyNames: "RoutingPolicyNames",
        sharedSegments: "SharedSegments",
      },
    },
    { additionalProperties: s.json() },
  );
