import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayConnectPeerAssociationSchema,
  type TransitGatewayConnectPeerAssociation,
} from "./transit-gateway-connect-peer-association.js";

export type GetTransitGatewayConnectPeerAssociationsResponse = {
  /** Information about the transit gateway Connect peer associations. */
  transitGatewayConnectPeerAssociations?: TransitGatewayConnectPeerAssociation[];
  /** The token to use for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransitGatewayConnectPeerAssociationsResponseSchema: Schema<GetTransitGatewayConnectPeerAssociationsResponse> =
  s.object<GetTransitGatewayConnectPeerAssociationsResponse>(
    {
      transitGatewayConnectPeerAssociations: s.optional(
        s.array(s.lazy(() => transitGatewayConnectPeerAssociationSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayConnectPeerAssociations: "TransitGatewayConnectPeerAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
