import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";
import { typeSchema, type Type } from "./type.js";

export type ConnectionHealth = {
  /** The connection type. */
  type?: Type;
  /** The connection status. */
  status?: Status;
  /** The time the status was last updated. */
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionHealthSchema: Schema<ConnectionHealth> = s.object<ConnectionHealth>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    timestamp: s.optional(s.dateTime()),
    _keysMap: {
      type: "Type",
      status: "Status",
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
