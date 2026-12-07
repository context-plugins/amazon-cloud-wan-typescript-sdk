import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionSchema, type Connection } from "./connection.js";

export type GetConnectionsResponse = {
  /** Information about the connections. */
  connections?: Connection[];
  /** The token to use for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectionsResponseSchema: Schema<GetConnectionsResponse> = s.object<GetConnectionsResponse>(
  {
    connections: s.optional(s.array(s.lazy(() => connectionSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      connections: "Connections",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
