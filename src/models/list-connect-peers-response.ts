import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectPeerSummarySchema, type ConnectPeerSummary } from "./connect-peer-summary.js";

export type ListConnectPeersResponse = {
  /** Describes the Connect peers. */
  connectPeers?: ConnectPeerSummary[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectPeersResponseSchema: Schema<ListConnectPeersResponse> =
  s.object<ListConnectPeersResponse>(
    {
      connectPeers: s.optional(s.array(s.lazy(() => connectPeerSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        connectPeers: "ConnectPeers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
