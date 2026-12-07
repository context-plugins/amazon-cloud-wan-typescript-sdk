import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteTableAttachmentSchema,
  type TransitGatewayRouteTableAttachment,
} from "./transit-gateway-route-table-attachment.js";

export type GetTransitGatewayRouteTableAttachmentResponse = {
  transitGatewayRouteTableAttachment?: TransitGatewayRouteTableAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayRouteTableAttachmentResponseSchema: Schema<GetTransitGatewayRouteTableAttachmentResponse> =
  s.object<GetTransitGatewayRouteTableAttachmentResponse>(
    {
      transitGatewayRouteTableAttachment: s.optional(s.lazy(() => transitGatewayRouteTableAttachmentSchema)),
      _keysMap: {
        transitGatewayRouteTableAttachment: "TransitGatewayRouteTableAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
