import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerGatewayAssociationSchema,
  type CustomerGatewayAssociation,
} from "./customer-gateway-association.js";

export type DisassociateCustomerGatewayResponse = {
  customerGatewayAssociation?: CustomerGatewayAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateCustomerGatewayResponseSchema: Schema<DisassociateCustomerGatewayResponse> =
  s.object<DisassociateCustomerGatewayResponse>(
    {
      customerGatewayAssociation: s.optional(s.lazy(() => customerGatewayAssociationSchema)),
      _keysMap: {
        customerGatewayAssociation: "CustomerGatewayAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
