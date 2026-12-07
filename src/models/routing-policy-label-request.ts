import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingPolicyLabelRequest = {
  /** The ID of the core network containing the attachment. */
  coreNetworkId: string;
  /** The ID of the attachment to apply the routing policy label to. */
  attachmentId: string;
  /** The routing policy label to apply to the attachment. */
  routingPolicyLabel: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingPolicyLabelRequestSchema: Schema<RoutingPolicyLabelRequest> =
  s.object<RoutingPolicyLabelRequest>(
    {
      coreNetworkId: s.string(),
      attachmentId: s.string(),
      routingPolicyLabel: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        attachmentId: "AttachmentId",
        routingPolicyLabel: "RoutingPolicyLabel",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
