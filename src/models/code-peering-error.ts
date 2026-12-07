import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for the peering request. */
export const CodePeeringError = {
  TransitGatewayNotFound: "TRANSIT_GATEWAY_NOT_FOUND",
  TransitGatewayPeersLimitExceeded: "TRANSIT_GATEWAY_PEERS_LIMIT_EXCEEDED",
  MissingPermissions: "MISSING_PERMISSIONS",
  InternalError: "INTERNAL_ERROR",
  EdgeLocationPeerDuplicate: "EDGE_LOCATION_PEER_DUPLICATE",
  InvalidTransitGatewayState: "INVALID_TRANSIT_GATEWAY_STATE",
  TransitGatewayEncryptionNotSupported: "TRANSIT_GATEWAY_ENCRYPTION_NOT_SUPPORTED",
  CreationFailed: "CREATION_FAILED",
  DeletionFailed: "DELETION_FAILED",
} as const;
export type CodePeeringError = (typeof CodePeeringError)[keyof typeof CodePeeringError] | (string & {});

export const codePeeringErrorSchema: EnumSchema<CodePeeringError> =
  s.enumOf<CodePeeringError>(CodePeeringError);
