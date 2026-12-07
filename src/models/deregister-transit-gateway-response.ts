import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRegistrationSchema,
  type TransitGatewayRegistration,
} from "./transit-gateway-registration.js";

export type DeregisterTransitGatewayResponse = {
  transitGatewayRegistration?: TransitGatewayRegistration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterTransitGatewayResponseSchema: Schema<DeregisterTransitGatewayResponse> =
  s.object<DeregisterTransitGatewayResponse>(
    {
      transitGatewayRegistration: s.optional(s.lazy(() => transitGatewayRegistrationSchema)),
      _keysMap: {
        transitGatewayRegistration: "TransitGatewayRegistration",
      },
    },
    { additionalProperties: s.json() },
  );
