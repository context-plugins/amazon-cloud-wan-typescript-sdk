import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveAttachmentRoutingPolicyLabelResponse = {
  /** The ID of the core network containing the attachment. */
  coreNetworkId?: string;
  /** The ID of the attachment from which the routing policy label was removed. */
  attachmentId?: string;
  /** The routing policy label that was removed from the attachment. */
  routingPolicyLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeAttachmentRoutingPolicyLabelResponseSchema: Schema<RemoveAttachmentRoutingPolicyLabelResponse> =
  s.object<RemoveAttachmentRoutingPolicyLabelResponse>(
    {
      coreNetworkId: s.optional(s.string()),
      attachmentId: s.optional(s.string()),
      routingPolicyLabel: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        attachmentId: "AttachmentId",
        routingPolicyLabel: "RoutingPolicyLabel",
      },
    },
    { additionalProperties: s.json() },
  );
