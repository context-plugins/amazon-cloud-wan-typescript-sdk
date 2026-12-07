import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";

export type TransitGatewayRouteTableAttachment = {
  attachment?: Attachment;
  /** The ID of the peering attachment. */
  peeringId?: string;
  /**
   * The ARN of the transit gateway attachment route table. For example,
   * "TransitGatewayRouteTableArn":
   * "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456".
   */
  transitGatewayRouteTableArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteTableAttachmentSchema: Schema<TransitGatewayRouteTableAttachment> =
  s.object<TransitGatewayRouteTableAttachment>(
    {
      attachment: s.optional(s.lazy(() => attachmentSchema)),
      peeringId: s.optional(s.string()),
      transitGatewayRouteTableArn: s.optional(s.string()),
      _keysMap: {
        attachment: "Attachment",
        peeringId: "PeeringId",
        transitGatewayRouteTableArn: "TransitGatewayRouteTableArn",
      },
    },
    { additionalProperties: s.json() },
  );
