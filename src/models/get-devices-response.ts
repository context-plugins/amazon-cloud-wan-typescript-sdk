import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceSchema, type Device } from "./device.js";

export type GetDevicesResponse = {
  /** The devices. */
  devices?: Device[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDevicesResponseSchema: Schema<GetDevicesResponse> = s.object<GetDevicesResponse>(
  {
    devices: s.optional(s.array(s.lazy(() => deviceSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      devices: "Devices",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
