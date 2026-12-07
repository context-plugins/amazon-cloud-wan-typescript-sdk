import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { peeringSchema, type Peering } from "./peering.js";

export type TransitGatewayPeering = {
  peering?: Peering;
  /** The ARN of the transit gateway. */
  transitGatewayArn?: string;
  /** The ID of the transit gateway peering attachment. */
  transitGatewayPeeringAttachmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPeeringSchema: Schema<TransitGatewayPeering> = s.object<TransitGatewayPeering>(
  {
    peering: s.optional(s.lazy(() => peeringSchema)),
    transitGatewayArn: s.optional(s.string()),
    transitGatewayPeeringAttachmentId: s.optional(s.string()),
    _keysMap: {
      peering: "Peering",
      transitGatewayArn: "TransitGatewayArn",
      transitGatewayPeeringAttachmentId: "TransitGatewayPeeringAttachmentId",
    },
  },
  { additionalProperties: s.json() },
);
