import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";
import {
  connectAttachmentOptionsSchema,
  type ConnectAttachmentOptions,
} from "./connect-attachment-options.js";

export type ConnectAttachment = {
  attachment?: Attachment;
  /** The ID of the transport attachment. */
  transportAttachmentId?: string;
  options?: ConnectAttachmentOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectAttachmentSchema: Schema<ConnectAttachment> = s.object<ConnectAttachment>(
  {
    attachment: s.optional(s.lazy(() => attachmentSchema)),
    transportAttachmentId: s.optional(s.string()),
    options: s.optional(s.lazy(() => connectAttachmentOptionsSchema)),
    _keysMap: {
      attachment: "Attachment",
      transportAttachmentId: "TransportAttachmentId",
      options: "Options",
    },
  },
  { additionalProperties: s.json() },
);
