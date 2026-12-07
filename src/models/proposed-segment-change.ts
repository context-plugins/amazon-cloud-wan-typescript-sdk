import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ProposedSegmentChange = {
  /** The list of key-value tags that changed for the segment. */
  tags?: Tag[];
  /** The rule number in the policy document that applies to this change. */
  attachmentPolicyRuleNumber?: number;
  /** The name of the segment to change. */
  segmentName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proposedSegmentChangeSchema: Schema<ProposedSegmentChange> = s.object<ProposedSegmentChange>(
  {
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    attachmentPolicyRuleNumber: s.optional(s.int()),
    segmentName: s.optional(s.string()),
    _keysMap: {
      tags: "Tags",
      attachmentPolicyRuleNumber: "AttachmentPolicyRuleNumber",
      segmentName: "SegmentName",
    },
  },
  { additionalProperties: s.json() },
);
