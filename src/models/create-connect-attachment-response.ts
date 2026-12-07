import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectAttachmentSchema, type ConnectAttachment } from "./connect-attachment.js";

export type CreateConnectAttachmentResponse = {
  connectAttachment?: ConnectAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConnectAttachmentResponseSchema: Schema<CreateConnectAttachmentResponse> =
  s.object<CreateConnectAttachmentResponse>(
    {
      connectAttachment: s.optional(s.lazy(() => connectAttachmentSchema)),
      _keysMap: {
        connectAttachment: "ConnectAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
