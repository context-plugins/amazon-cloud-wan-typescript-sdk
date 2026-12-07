import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";

export type DirectConnectGatewayAttachment = {
  attachment?: Attachment;
  /** The Direct Connect gateway attachment ARN. */
  directConnectGatewayArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directConnectGatewayAttachmentSchema: Schema<DirectConnectGatewayAttachment> =
  s.object<DirectConnectGatewayAttachment>(
    {
      attachment: s.optional(s.lazy(() => attachmentSchema)),
      directConnectGatewayArn: s.optional(s.string()),
      _keysMap: {
        attachment: "Attachment",
        directConnectGatewayArn: "DirectConnectGatewayArn",
      },
    },
    { additionalProperties: s.json() },
  );
