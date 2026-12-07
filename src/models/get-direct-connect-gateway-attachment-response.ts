import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directConnectGatewayAttachmentSchema,
  type DirectConnectGatewayAttachment,
} from "./direct-connect-gateway-attachment.js";

export type GetDirectConnectGatewayAttachmentResponse = {
  directConnectGatewayAttachment?: DirectConnectGatewayAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDirectConnectGatewayAttachmentResponseSchema: Schema<GetDirectConnectGatewayAttachmentResponse> =
  s.object<GetDirectConnectGatewayAttachmentResponse>(
    {
      directConnectGatewayAttachment: s.optional(s.lazy(() => directConnectGatewayAttachmentSchema)),
      _keysMap: {
        directConnectGatewayAttachment: "DirectConnectGatewayAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
