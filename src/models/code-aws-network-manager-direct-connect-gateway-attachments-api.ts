import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for the attachment request. */
export const CodeAwsNetworkManagerDirectConnectGatewayAttachmentsApi = {
  VpcNotFound: "VPC_NOT_FOUND",
  SubnetNotFound: "SUBNET_NOT_FOUND",
  SubnetDuplicatedInAvailabilityZone: "SUBNET_DUPLICATED_IN_AVAILABILITY_ZONE",
  SubnetNoFreeAddresses: "SUBNET_NO_FREE_ADDRESSES",
  SubnetUnsupportedAvailabilityZone: "SUBNET_UNSUPPORTED_AVAILABILITY_ZONE",
  SubnetNoIpv6Cidrs: "SUBNET_NO_IPV6_CIDRS",
  SecurityGroupReferencingUnsupportedAvailabilityZone:
    "SECURITY_GROUP_REFERENCING_UNSUPPORTED_AVAILABILITY_ZONE",
  VpnConnectionNotFound: "VPN_CONNECTION_NOT_FOUND",
  MaximumNoEncapLimitExceeded: "MAXIMUM_NO_ENCAP_LIMIT_EXCEEDED",
  DirectConnectGatewayNotFound: "DIRECT_CONNECT_GATEWAY_NOT_FOUND",
  DirectConnectGatewayExistingAttachments: "DIRECT_CONNECT_GATEWAY_EXISTING_ATTACHMENTS",
  DirectConnectGatewayNoPrivateVif: "DIRECT_CONNECT_GATEWAY_NO_PRIVATE_VIF",
  VpnExistingAssociations: "VPN_EXISTING_ASSOCIATIONS",
  VpnStaticRoutesNatUnsupported: "VPN_STATIC_ROUTES_NAT_UNSUPPORTED",
  VpcUnsupportedFeatures: "VPC_UNSUPPORTED_FEATURES",
  DirectConnectGatewayTopologyRestrictions: "DIRECT_CONNECT_GATEWAY_TOPOLOGY_RESTRICTIONS",
  CreationFailed: "CREATION_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeletionFailed: "DELETION_FAILED",
} as const;
export type CodeAwsNetworkManagerDirectConnectGatewayAttachmentsApi =
  | (typeof CodeAwsNetworkManagerDirectConnectGatewayAttachmentsApi)[keyof typeof CodeAwsNetworkManagerDirectConnectGatewayAttachmentsApi]
  | (string & {});

export const codeAwsNetworkManagerDirectConnectGatewayAttachmentsApiSchema: EnumSchema<CodeAwsNetworkManagerDirectConnectGatewayAttachmentsApi> =
  s.enumOf<CodeAwsNetworkManagerDirectConnectGatewayAttachmentsApi>(
    CodeAwsNetworkManagerDirectConnectGatewayAttachmentsApi,
  );
