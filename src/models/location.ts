import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Location = {
  /** The physical address. */
  address?: string;
  /** The latitude. */
  latitude?: string;
  /** The longitude. */
  longitude?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationSchema: Schema<Location> = s.object<Location>(
  {
    address: s.optional(s.string()),
    latitude: s.optional(s.string()),
    longitude: s.optional(s.string()),
    _keysMap: {
      address: "Address",
      latitude: "Latitude",
      longitude: "Longitude",
    },
  },
  { additionalProperties: s.json() },
);
