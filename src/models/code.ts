import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for the Connect peer request. */
export const Code = {
  EdgeLocationNoFreeIps: "EDGE_LOCATION_NO_FREE_IPS",
  EdgeLocationPeerDuplicate: "EDGE_LOCATION_PEER_DUPLICATE",
  SubnetNotFound: "SUBNET_NOT_FOUND",
  IpOutsideSubnetCidrRange: "IP_OUTSIDE_SUBNET_CIDR_RANGE",
  InvalidInsideCidrBlock: "INVALID_INSIDE_CIDR_BLOCK",
  NoAssociatedCidrBlock: "NO_ASSOCIATED_CIDR_BLOCK",
  CreationFailed: "CREATION_FAILED",
  DeletionFailed: "DELETION_FAILED",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
