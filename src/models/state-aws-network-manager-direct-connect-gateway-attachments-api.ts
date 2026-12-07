import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the attachment. */
export const StateAwsNetworkManagerDirectConnectGatewayAttachmentsApi = {
  Rejected: "REJECTED",
  PendingAttachmentAcceptance: "PENDING_ATTACHMENT_ACCEPTANCE",
  Creating: "CREATING",
  Failed: "FAILED",
  Available: "AVAILABLE",
  Updating: "UPDATING",
  PendingNetworkUpdate: "PENDING_NETWORK_UPDATE",
  PendingTagAcceptance: "PENDING_TAG_ACCEPTANCE",
  Deleting: "DELETING",
} as const;
export type StateAwsNetworkManagerDirectConnectGatewayAttachmentsApi =
  | (typeof StateAwsNetworkManagerDirectConnectGatewayAttachmentsApi)[keyof typeof StateAwsNetworkManagerDirectConnectGatewayAttachmentsApi]
  | (string & {});

export const stateAwsNetworkManagerDirectConnectGatewayAttachmentsApiSchema: EnumSchema<StateAwsNetworkManagerDirectConnectGatewayAttachmentsApi> =
  s.enumOf<StateAwsNetworkManagerDirectConnectGatewayAttachmentsApi>(
    StateAwsNetworkManagerDirectConnectGatewayAttachmentsApi,
  );
