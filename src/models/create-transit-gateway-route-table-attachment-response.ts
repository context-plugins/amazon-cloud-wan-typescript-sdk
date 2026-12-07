import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteTableAttachmentSchema,
  type TransitGatewayRouteTableAttachment,
} from "./transit-gateway-route-table-attachment.js";

export type CreateTransitGatewayRouteTableAttachmentResponse = {
  transitGatewayRouteTableAttachment?: TransitGatewayRouteTableAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayRouteTableAttachmentResponseSchema: Schema<CreateTransitGatewayRouteTableAttachmentResponse> =
  s.object<CreateTransitGatewayRouteTableAttachmentResponse>(
    {
      transitGatewayRouteTableAttachment: s.optional(s.lazy(() => transitGatewayRouteTableAttachmentSchema)),
      _keysMap: {
        transitGatewayRouteTableAttachment: "TransitGatewayRouteTableAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
