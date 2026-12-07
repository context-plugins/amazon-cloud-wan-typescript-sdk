import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRegistrationStateReasonSchema,
  type TransitGatewayRegistrationStateReason,
} from "./transit-gateway-registration-state-reason.js";

export type TransitGatewayRegistration = {
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The Amazon Resource Name (ARN) of the transit gateway. */
  transitGatewayArn?: string;
  state?: TransitGatewayRegistrationStateReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRegistrationSchema: Schema<TransitGatewayRegistration> =
  s.object<TransitGatewayRegistration>(
    {
      globalNetworkId: s.optional(s.string()),
      transitGatewayArn: s.optional(s.string()),
      state: s.optional(s.lazy(() => transitGatewayRegistrationStateReasonSchema)),
      _keysMap: {
        globalNetworkId: "GlobalNetworkId",
        transitGatewayArn: "TransitGatewayArn",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
