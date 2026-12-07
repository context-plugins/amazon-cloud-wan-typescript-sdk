import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAwsNetworkManagerTransitGatewayRegistrationsApiSchema,
  type CodeAwsNetworkManagerTransitGatewayRegistrationsApi,
} from "./code-aws-network-manager-transit-gateway-registrations-api.js";

export type TransitGatewayRegistrationStateReason = {
  /** The code for the state reason. */
  code?: CodeAwsNetworkManagerTransitGatewayRegistrationsApi;
  /** The message for the state reason. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRegistrationStateReasonSchema: Schema<TransitGatewayRegistrationStateReason> =
  s.object<TransitGatewayRegistrationStateReason>(
    {
      code: s.optional(s.lazy(() => codeAwsNetworkManagerTransitGatewayRegistrationsApiSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
