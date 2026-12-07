import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectPeerAssociationSchema, type ConnectPeerAssociation } from "./connect-peer-association.js";

export type AssociateConnectPeerResponse = {
  connectPeerAssociation?: ConnectPeerAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateConnectPeerResponseSchema: Schema<AssociateConnectPeerResponse> =
  s.object<AssociateConnectPeerResponse>(
    {
      connectPeerAssociation: s.optional(s.lazy(() => connectPeerAssociationSchema)),
      _keysMap: {
        connectPeerAssociation: "ConnectPeerAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
