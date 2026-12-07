import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachmentRoutingPolicyAssociationSummarySchema,
  type AttachmentRoutingPolicyAssociationSummary,
} from "./attachment-routing-policy-association-summary.js";

export type ListAttachmentRoutingPolicyAssociationsResponse = {
  /** The list of attachment routing policy associations. */
  attachmentRoutingPolicyAssociations?: AttachmentRoutingPolicyAssociationSummary[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttachmentRoutingPolicyAssociationsResponseSchema: Schema<ListAttachmentRoutingPolicyAssociationsResponse> =
  s.object<ListAttachmentRoutingPolicyAssociationsResponse>(
    {
      attachmentRoutingPolicyAssociations: s.optional(
        s.array(s.lazy(() => attachmentRoutingPolicyAssociationSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        attachmentRoutingPolicyAssociations: "AttachmentRoutingPolicyAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
