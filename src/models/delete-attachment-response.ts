import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";

export type DeleteAttachmentResponse = {
  attachment?: Attachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAttachmentResponseSchema: Schema<DeleteAttachmentResponse> =
  s.object<DeleteAttachmentResponse>(
    {
      attachment: s.optional(s.lazy(() => attachmentSchema)),
      _keysMap: {
        attachment: "Attachment",
      },
    },
    { additionalProperties: s.json() },
  );
