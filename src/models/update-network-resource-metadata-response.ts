import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateNetworkResourceMetadataResponse = {
  /** The ARN of the resource. */
  resourceArn?: string;
  /** The updated resource metadata. */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateNetworkResourceMetadataResponseSchema: Schema<UpdateNetworkResourceMetadataResponse> =
  s.object<UpdateNetworkResourceMetadataResponse>(
    {
      resourceArn: s.optional(s.string()),
      metadata: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        resourceArn: "ResourceArn",
        metadata: "Metadata",
      },
    },
    { additionalProperties: s.json() },
  );
