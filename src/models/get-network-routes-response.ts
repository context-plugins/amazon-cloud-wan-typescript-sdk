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
import { networkRouteSchema, type NetworkRoute } from "./network-route.js";
import { routeTableTypeSchema, type RouteTableType } from "./route-table-type.js";

export type GetNetworkRoutesResponse = {
  /** The ARN of the route table. */
  routeTableArn?: string;
  coreNetworkSegmentEdge?: CoreNetworkSegmentEdgeIdentifier;
  coreNetworkNetworkFunctionGroup?: CoreNetworkNetworkFunctionGroupIdentifier;
  /** The route table type. */
  routeTableType?: RouteTableType;
  /** The route table creation time. */
  routeTableTimestamp?: Date;
  /** The network routes. */
  networkRoutes?: NetworkRoute[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkRoutesResponseSchema: Schema<GetNetworkRoutesResponse> =
  s.object<GetNetworkRoutesResponse>(
    {
      routeTableArn: s.optional(s.string()),
      coreNetworkSegmentEdge: s.optional(s.lazy(() => coreNetworkSegmentEdgeIdentifierSchema)),
      coreNetworkNetworkFunctionGroup: s.optional(
        s.lazy(() => coreNetworkNetworkFunctionGroupIdentifierSchema),
      ),
      routeTableType: s.optional(s.lazy(() => routeTableTypeSchema)),
      routeTableTimestamp: s.optional(s.dateTime()),
      networkRoutes: s.optional(s.array(s.lazy(() => networkRouteSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routeTableArn: "RouteTableArn",
        coreNetworkSegmentEdge: "CoreNetworkSegmentEdge",
        coreNetworkNetworkFunctionGroup: "CoreNetworkNetworkFunctionGroup",
        routeTableType: "RouteTableType",
        routeTableTimestamp: "RouteTableTimestamp",
        networkRoutes: "NetworkRoutes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
