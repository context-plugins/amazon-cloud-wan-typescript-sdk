import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalNetworksLinkAssociationsRequest = {
  /** The ID of the device. */
  deviceId: string;
  /** The ID of the link. */
  linkId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksLinkAssociationsRequestSchema: Schema<GlobalNetworksLinkAssociationsRequest> =
  s.object<GlobalNetworksLinkAssociationsRequest>(
    {
      deviceId: s.string(),
      linkId: s.string(),
      _keysMap: {
        deviceId: "DeviceId",
        linkId: "LinkId",
      },
    },
    { additionalProperties: s.json() },
  );
