import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerGatewayAssociationSchema,
  type CustomerGatewayAssociation,
} from "./customer-gateway-association.js";

export type GetCustomerGatewayAssociationsResponse = {
  /** The customer gateway associations. */
  customerGatewayAssociations?: CustomerGatewayAssociation[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomerGatewayAssociationsResponseSchema: Schema<GetCustomerGatewayAssociationsResponse> =
  s.object<GetCustomerGatewayAssociationsResponse>(
    {
      customerGatewayAssociations: s.optional(s.array(s.lazy(() => customerGatewayAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        customerGatewayAssociations: "CustomerGatewayAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
