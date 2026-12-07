import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsNetworkManagerCustomerGatewayAssociationsApiSchema,
  type StateAwsNetworkManagerCustomerGatewayAssociationsApi,
} from "./state-aws-network-manager-customer-gateway-associations-api.js";

export type CustomerGatewayAssociation = {
  /** The Amazon Resource Name (ARN) of the customer gateway. */
  customerGatewayArn?: string;
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The ID of the device. */
  deviceId?: string;
  /** The ID of the link. */
  linkId?: string;
  /** The association state. */
  state?: StateAwsNetworkManagerCustomerGatewayAssociationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerGatewayAssociationSchema: Schema<CustomerGatewayAssociation> =
  s.object<CustomerGatewayAssociation>(
    {
      customerGatewayArn: s.optional(s.string()),
      globalNetworkId: s.optional(s.string()),
      deviceId: s.optional(s.string()),
      linkId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAwsNetworkManagerCustomerGatewayAssociationsApiSchema)),
      _keysMap: {
        customerGatewayArn: "CustomerGatewayArn",
        globalNetworkId: "GlobalNetworkId",
        deviceId: "DeviceId",
        linkId: "LinkId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
