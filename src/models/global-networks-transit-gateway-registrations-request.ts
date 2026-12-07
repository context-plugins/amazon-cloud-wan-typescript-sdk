import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalNetworksTransitGatewayRegistrationsRequest = {
  /** The Amazon Resource Name (ARN) of the transit gateway. */
  transitGatewayArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksTransitGatewayRegistrationsRequestSchema: Schema<GlobalNetworksTransitGatewayRegistrationsRequest> =
  s.object<GlobalNetworksTransitGatewayRegistrationsRequest>(
    {
      transitGatewayArn: s.string(),
      _keysMap: {
        transitGatewayArn: "TransitGatewayArn",
      },
    },
    { additionalProperties: s.json() },
  );
