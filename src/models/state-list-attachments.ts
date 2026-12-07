import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateListAttachments = {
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
export type StateListAttachments =
  | (typeof StateListAttachments)[keyof typeof StateListAttachments]
  | (string & {});

export const stateListAttachmentsSchema: EnumSchema<StateListAttachments> =
  s.enumOf<StateListAttachments>(StateListAttachments);
