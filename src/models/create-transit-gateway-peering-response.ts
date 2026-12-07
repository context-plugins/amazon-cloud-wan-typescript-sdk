import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transitGatewayPeeringSchema, type TransitGatewayPeering } from "./transit-gateway-peering.js";

export type CreateTransitGatewayPeeringResponse = {
  transitGatewayPeering?: TransitGatewayPeering;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayPeeringResponseSchema: Schema<CreateTransitGatewayPeeringResponse> =
  s.object<CreateTransitGatewayPeeringResponse>(
    {
      transitGatewayPeering: s.optional(s.lazy(() => transitGatewayPeeringSchema)),
      _keysMap: {
        transitGatewayPeering: "TransitGatewayPeering",
      },
    },
    { additionalProperties: s.json() },
  );
