import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionSchema, type Connection } from "./connection.js";

export type UpdateConnectionResponse = {
  connection?: Connection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConnectionResponseSchema: Schema<UpdateConnectionResponse> =
  s.object<UpdateConnectionResponse>(
    {
      connection: s.optional(s.lazy(() => connectionSchema)),
      _keysMap: {
        connection: "Connection",
      },
    },
    { additionalProperties: s.json() },
  );
