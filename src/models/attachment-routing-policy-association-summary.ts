import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachmentRoutingPolicyAssociationSummary = {
  /** The ID of the attachment associated with the routing policy. */
  attachmentId?: string;
  /** The list of routing policies that are pending association with the attachment. */
  pendingRoutingPolicies?: string[];
  /** The list of routing policies currently associated with the attachment. */
  associatedRoutingPolicies?: string[];
  /** The routing policy label associated with the attachment. */
  routingPolicyLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentRoutingPolicyAssociationSummarySchema: Schema<AttachmentRoutingPolicyAssociationSummary> =
  s.object<AttachmentRoutingPolicyAssociationSummary>(
    {
      attachmentId: s.optional(s.string()),
      pendingRoutingPolicies: s.optional(s.array(s.string())),
      associatedRoutingPolicies: s.optional(s.array(s.string())),
      routingPolicyLabel: s.optional(s.string()),
      _keysMap: {
        attachmentId: "AttachmentId",
        pendingRoutingPolicies: "PendingRoutingPolicies",
        associatedRoutingPolicies: "AssociatedRoutingPolicies",
        routingPolicyLabel: "RoutingPolicyLabel",
      },
    },
    { additionalProperties: s.json() },
  );
