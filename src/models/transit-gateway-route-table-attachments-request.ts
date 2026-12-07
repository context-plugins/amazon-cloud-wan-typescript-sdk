import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TransitGatewayRouteTableAttachmentsRequest = {
  /** The ID of the peer for the */
  peeringId: string;
  /**
   * The ARN of the transit gateway route table for the attachment request. For example,
   * "TransitGatewayRouteTableArn":
   * "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456".
   */
  transitGatewayRouteTableArn: string;
  /**
   * The routing policy label to apply to the Transit Gateway route table attachment for traffic
   * routing decisions.
   */
  routingPolicyLabel?: string;
  /** The list of key-value tags associated with the request. */
  tags?: Tag[];
  /** The client token associated with the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteTableAttachmentsRequestSchema: Schema<TransitGatewayRouteTableAttachmentsRequest> =
  s.object<TransitGatewayRouteTableAttachmentsRequest>(
    {
      peeringId: s.string(),
      transitGatewayRouteTableArn: s.string(),
      routingPolicyLabel: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        peeringId: "PeeringId",
        transitGatewayRouteTableArn: "TransitGatewayRouteTableArn",
        routingPolicyLabel: "RoutingPolicyLabel",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
