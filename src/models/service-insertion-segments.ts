import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceInsertionSegments = {
  /** The list of segments associated with the send-via action. */
  sendVia?: string[];
  /** The list of segments associated with the send-to action. */
  sendTo?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceInsertionSegmentsSchema: Schema<ServiceInsertionSegments> =
  s.object<ServiceInsertionSegments>(
    {
      sendVia: s.optional(s.array(s.string())),
      sendTo: s.optional(s.array(s.string())),
      _keysMap: {
        sendVia: "SendVia",
        sendTo: "SendTo",
      },
    },
    { additionalProperties: s.json() },
  );
