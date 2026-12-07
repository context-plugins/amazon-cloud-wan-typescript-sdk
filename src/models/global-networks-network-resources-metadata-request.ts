import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalNetworksNetworkResourcesMetadataRequest = {
  /** The resource metadata. */
  metadata: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksNetworkResourcesMetadataRequestSchema: Schema<GlobalNetworksNetworkResourcesMetadataRequest> =
  s.object<GlobalNetworksNetworkResourcesMetadataRequest>(
    {
      metadata: s.record(s.string(), s.string()),
      _keysMap: {
        metadata: "Metadata",
      },
    },
    { additionalProperties: s.json() },
  );
