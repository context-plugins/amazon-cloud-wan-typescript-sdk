import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRegistrationSchema,
  type TransitGatewayRegistration,
} from "./transit-gateway-registration.js";

export type GetTransitGatewayRegistrationsResponse = {
  /** The transit gateway registrations. */
  transitGatewayRegistrations?: TransitGatewayRegistration[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayRegistrationsResponseSchema: Schema<GetTransitGatewayRegistrationsResponse> =
  s.object<GetTransitGatewayRegistrationsResponse>(
    {
      transitGatewayRegistrations: s.optional(s.array(s.lazy(() => transitGatewayRegistrationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayRegistrations: "TransitGatewayRegistrations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
