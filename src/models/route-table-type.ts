import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The route table type. */
export const RouteTableType = {
  TransitGatewayRouteTable: "TRANSIT_GATEWAY_ROUTE_TABLE",
  CoreNetworkSegment: "CORE_NETWORK_SEGMENT",
  NetworkFunctionGroup: "NETWORK_FUNCTION_GROUP",
} as const;
export type RouteTableType = (typeof RouteTableType)[keyof typeof RouteTableType] | (string & {});

export const routeTableTypeSchema: EnumSchema<RouteTableType> = s.enumOf<RouteTableType>(RouteTableType);
