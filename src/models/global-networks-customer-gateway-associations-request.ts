import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalNetworksCustomerGatewayAssociationsRequest = {
  /** The Amazon Resource Name (ARN) of the customer gateway. */
  customerGatewayArn: string;
  /** The ID of the device. */
  deviceId: string;
  /** The ID of the link. */
  linkId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksCustomerGatewayAssociationsRequestSchema: Schema<GlobalNetworksCustomerGatewayAssociationsRequest> =
  s.object<GlobalNetworksCustomerGatewayAssociationsRequest>(
    {
      customerGatewayArn: s.string(),
      deviceId: s.string(),
      linkId: s.optional(s.string()),
      _keysMap: {
        customerGatewayArn: "CustomerGatewayArn",
        deviceId: "DeviceId",
        linkId: "LinkId",
      },
    },
    { additionalProperties: s.json() },
  );
