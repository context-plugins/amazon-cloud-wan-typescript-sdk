import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectPeerAssociationSchema, type ConnectPeerAssociation } from "./connect-peer-association.js";

export type DisassociateConnectPeerResponse = {
  connectPeerAssociation?: ConnectPeerAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateConnectPeerResponseSchema: Schema<DisassociateConnectPeerResponse> =
  s.object<DisassociateConnectPeerResponse>(
    {
      connectPeerAssociation: s.optional(s.lazy(() => connectPeerAssociationSchema)),
      _keysMap: {
        connectPeerAssociation: "ConnectPeerAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
