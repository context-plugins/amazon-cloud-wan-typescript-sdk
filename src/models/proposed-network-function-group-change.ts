import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ProposedNetworkFunctionGroupChange = {
  /**
   * The list of proposed changes to the key-value tags associated with the network function group.
   */
  tags?: Tag[];
  /** The proposed new attachment policy rule number for the network function group. */
  attachmentPolicyRuleNumber?: number;
  /** The proposed name change for the network function group name. */
  networkFunctionGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const proposedNetworkFunctionGroupChangeSchema: Schema<ProposedNetworkFunctionGroupChange> =
  s.object<ProposedNetworkFunctionGroupChange>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      attachmentPolicyRuleNumber: s.optional(s.int()),
      networkFunctionGroupName: s.optional(s.string()),
      _keysMap: {
        tags: "Tags",
        attachmentPolicyRuleNumber: "AttachmentPolicyRuleNumber",
        networkFunctionGroupName: "NetworkFunctionGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
