import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";
import { vpcOptionsSchema, type VpcOptions } from "./vpc-options.js";

export type VpcAttachment = {
  attachment?: Attachment;
  /** The subnet ARNs. */
  subnetArns?: string[];
  options?: VpcOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcAttachmentSchema: Schema<VpcAttachment> = s.object<VpcAttachment>(
  {
    attachment: s.optional(s.lazy(() => attachmentSchema)),
    subnetArns: s.optional(s.array(s.string())),
    options: s.optional(s.lazy(() => vpcOptionsSchema)),
    _keysMap: {
      attachment: "Attachment",
      subnetArns: "SubnetArns",
      options: "Options",
    },
  },
  { additionalProperties: s.json() },
);
