import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouteAnalysisEndpointOptionsSpecification = {
  /** The ARN of the transit gateway attachment. */
  transitGatewayAttachmentArn?: string;
  /** The IP address. */
  ipAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeAnalysisEndpointOptionsSpecificationSchema: Schema<RouteAnalysisEndpointOptionsSpecification> =
  s.object<RouteAnalysisEndpointOptionsSpecification>(
    {
      transitGatewayAttachmentArn: s.optional(s.string()),
      ipAddress: s.optional(s.string()),
      _keysMap: {
        transitGatewayAttachmentArn: "TransitGatewayAttachmentArn",
        ipAddress: "IpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
