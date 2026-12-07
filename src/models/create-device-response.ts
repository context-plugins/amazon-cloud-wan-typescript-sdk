import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceSchema, type Device } from "./device.js";

export type CreateDeviceResponse = {
  device?: Device;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDeviceResponseSchema: Schema<CreateDeviceResponse> = s.object<CreateDeviceResponse>(
  {
    device: s.optional(s.lazy(() => deviceSchema)),
    _keysMap: {
      device: "Device",
    },
  },
  { additionalProperties: s.json() },
);
