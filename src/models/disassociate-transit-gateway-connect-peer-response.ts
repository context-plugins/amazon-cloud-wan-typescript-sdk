import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayConnectPeerAssociationSchema,
  type TransitGatewayConnectPeerAssociation,
} from "./transit-gateway-connect-peer-association.js";

export type DisassociateTransitGatewayConnectPeerResponse = {
  transitGatewayConnectPeerAssociation?: TransitGatewayConnectPeerAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateTransitGatewayConnectPeerResponseSchema: Schema<DisassociateTransitGatewayConnectPeerResponse> =
  s.object<DisassociateTransitGatewayConnectPeerResponse>(
    {
      transitGatewayConnectPeerAssociation: s.optional(
        s.lazy(() => transitGatewayConnectPeerAssociationSchema),
      ),
      _keysMap: {
        transitGatewayConnectPeerAssociation: "TransitGatewayConnectPeerAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
