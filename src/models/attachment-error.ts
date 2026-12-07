import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAwsNetworkManagerDirectConnectGatewayAttachmentsApiSchema,
  type CodeAwsNetworkManagerDirectConnectGatewayAttachmentsApi,
} from "./code-aws-network-manager-direct-connect-gateway-attachments-api.js";

export type AttachmentError = {
  /** The error code for the attachment request. */
  code?: CodeAwsNetworkManagerDirectConnectGatewayAttachmentsApi;
  /** The message associated with the error code. */
  message?: string;
  /** The ARN of the requested attachment resource. */
  resourceArn?: string;
  /** The ID of the attachment request. */
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentErrorSchema: Schema<AttachmentError> = s.object<AttachmentError>(
  {
    code: s.optional(s.lazy(() => codeAwsNetworkManagerDirectConnectGatewayAttachmentsApiSchema)),
    message: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    requestId: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
      resourceArn: "ResourceArn",
      requestId: "RequestId",
    },
  },
  { additionalProperties: s.json() },
);
