import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coreNetworkNetworkFunctionGroupIdentifierSchema,
  type CoreNetworkNetworkFunctionGroupIdentifier,
} from "./core-network-network-function-group-identifier.js";
import {
  coreNetworkSegmentEdgeIdentifierSchema,
  type CoreNetworkSegmentEdgeIdentifier,
} from "./core-network-segment-edge-identifier.js";

export type RouteTableIdentifier = {
  /**
   * The ARN of the transit gateway route table for the attachment request. For example,
   * "TransitGatewayRouteTableArn":
   * "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456".
   */
  transitGatewayRouteTableArn?: string;
  coreNetworkSegmentEdge?: CoreNetworkSegmentEdgeIdentifier;
  coreNetworkNetworkFunctionGroup?: CoreNetworkNetworkFunctionGroupIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeTableIdentifierSchema: Schema<RouteTableIdentifier> = s.object<RouteTableIdentifier>(
  {
    transitGatewayRouteTableArn: s.optional(s.string()),
    coreNetworkSegmentEdge: s.optional(s.lazy(() => coreNetworkSegmentEdgeIdentifierSchema)),
    coreNetworkNetworkFunctionGroup: s.optional(
      s.lazy(() => coreNetworkNetworkFunctionGroupIdentifierSchema),
    ),
    _keysMap: {
      transitGatewayRouteTableArn: "TransitGatewayRouteTableArn",
      coreNetworkSegmentEdge: "CoreNetworkSegmentEdge",
      coreNetworkNetworkFunctionGroup: "CoreNetworkNetworkFunctionGroup",
    },
  },
  { additionalProperties: s.json() },
);
