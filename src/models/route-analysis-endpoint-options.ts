import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouteAnalysisEndpointOptions = {
  /** The ARN of the transit gateway attachment. */
  transitGatewayAttachmentArn?: string;
  /** The ARN of the transit gateway. */
  transitGatewayArn?: string;
  /** The IP address. */
  ipAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeAnalysisEndpointOptionsSchema: Schema<RouteAnalysisEndpointOptions> =
  s.object<RouteAnalysisEndpointOptions>(
    {
      transitGatewayAttachmentArn: s.optional(s.string()),
      transitGatewayArn: s.optional(s.string()),
      ipAddress: s.optional(s.string()),
      _keysMap: {
        transitGatewayAttachmentArn: "TransitGatewayAttachmentArn",
        transitGatewayArn: "TransitGatewayArn",
        ipAddress: "IpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
