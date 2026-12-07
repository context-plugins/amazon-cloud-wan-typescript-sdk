import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachment = {
  /**
   * One or more edge locations to update for the Direct Connect gateway attachment. The updated
   * array of edge locations overwrites the previous array of locations. EdgeLocations is only used
   * for Direct Connect gateway attachments.
   */
  edgeLocations?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachmentSchema: Schema<DirectConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachment> =
  s.object<DirectConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachment>(
    {
      edgeLocations: s.optional(s.array(s.string())),
      _keysMap: {
        edgeLocations: "EdgeLocations",
      },
    },
    { additionalProperties: s.json() },
  );
