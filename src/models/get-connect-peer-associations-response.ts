import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectPeerAssociationSchema, type ConnectPeerAssociation } from "./connect-peer-association.js";

export type GetConnectPeerAssociationsResponse = {
  /** Displays a list of Connect peer associations. */
  connectPeerAssociations?: ConnectPeerAssociation[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectPeerAssociationsResponseSchema: Schema<GetConnectPeerAssociationsResponse> =
  s.object<GetConnectPeerAssociationsResponse>(
    {
      connectPeerAssociations: s.optional(s.array(s.lazy(() => connectPeerAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        connectPeerAssociations: "ConnectPeerAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
