import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcOptionsSchema, type VpcOptions } from "./vpc-options.js";

export type VpcAttachmentsRequestUpdateVpcAttachment = {
  /** Adds a subnet ARN to the VPC attachment. */
  addSubnetArns?: string[];
  /** Removes a subnet ARN from the attachment. */
  removeSubnetArns?: string[];
  options?: VpcOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcAttachmentsRequestUpdateVpcAttachmentSchema: Schema<VpcAttachmentsRequestUpdateVpcAttachment> =
  s.object<VpcAttachmentsRequestUpdateVpcAttachment>(
    {
      addSubnetArns: s.optional(s.array(s.string())),
      removeSubnetArns: s.optional(s.array(s.string())),
      options: s.optional(s.lazy(() => vpcOptionsSchema)),
      _keysMap: {
        addSubnetArns: "AddSubnetArns",
        removeSubnetArns: "RemoveSubnetArns",
        options: "Options",
      },
    },
    { additionalProperties: s.json() },
  );
