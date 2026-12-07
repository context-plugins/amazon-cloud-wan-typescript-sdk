import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectAttachmentSchema, type ConnectAttachment } from "./connect-attachment.js";

export type GetConnectAttachmentResponse = {
  connectAttachment?: ConnectAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectAttachmentResponseSchema: Schema<GetConnectAttachmentResponse> =
  s.object<GetConnectAttachmentResponse>(
    {
      connectAttachment: s.optional(s.lazy(() => connectAttachmentSchema)),
      _keysMap: {
        connectAttachment: "ConnectAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
