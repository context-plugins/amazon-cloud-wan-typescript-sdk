import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The reason code. Available only if a connection is not found.
 * BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND - Found a black hole route with the destination CIDR block.
 * CYCLIC_PATH_DETECTED - Found the same resource multiple times while traversing the path.
 * INACTIVE_ROUTE_FOR_DESTINATION_FOUND - Found an inactive route with the destination CIDR block.
 * MAX_HOPS_EXCEEDED - Analysis exceeded 64 hops without finding the destination. ROUTE_NOT_FOUND -
 * Cannot find a route table with the destination CIDR block. TGW_ATTACH_ARN_NO_MATCH - Found an
 * attachment, but not with the correct destination ARN. TGW_ATTACH
 */
export const ReasonCode = {
  TransitGatewayAttachmentNotFound: "TRANSIT_GATEWAY_ATTACHMENT_NOT_FOUND",
  TransitGatewayAttachmentNotInTransitGateway: "TRANSIT_GATEWAY_ATTACHMENT_NOT_IN_TRANSIT_GATEWAY",
  CyclicPathDetected: "CYCLIC_PATH_DETECTED",
  TransitGatewayAttachmentStableRouteTableNotFound: "TRANSIT_GATEWAY_ATTACHMENT_STABLE_ROUTE_TABLE_NOT_FOUND",
  RouteNotFound: "ROUTE_NOT_FOUND",
  BlackholeRouteForDestinationFound: "BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND",
  InactiveRouteForDestinationFound: "INACTIVE_ROUTE_FOR_DESTINATION_FOUND",
  TransitGatewayAttachmentAttachArnNoMatch: "TRANSIT_GATEWAY_ATTACHMENT_ATTACH_ARN_NO_MATCH",
  MaxHopsExceeded: "MAX_HOPS_EXCEEDED",
  PossibleMiddlebox: "POSSIBLE_MIDDLEBOX",
  NoDestinationArnProvided: "NO_DESTINATION_ARN_PROVIDED",
} as const;
export type ReasonCode = (typeof ReasonCode)[keyof typeof ReasonCode] | (string & {});

export const reasonCodeSchema: EnumSchema<ReasonCode> = s.enumOf<ReasonCode>(ReasonCode);
