import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutAttachmentRoutingPolicyLabelResponse = {
  /** The ID of the core network containing the attachment. */
  coreNetworkId?: string;
  /** The ID of the attachment that received the routing policy label. */
  attachmentId?: string;
  /** The routing policy label that was applied to the attachment. */
  routingPolicyLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAttachmentRoutingPolicyLabelResponseSchema: Schema<PutAttachmentRoutingPolicyLabelResponse> =
  s.object<PutAttachmentRoutingPolicyLabelResponse>(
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
