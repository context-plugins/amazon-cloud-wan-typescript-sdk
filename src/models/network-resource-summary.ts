import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkResourceSummary = {
  /** The ARN of the gateway. */
  registeredGatewayArn?: string;
  /** The ARN of the resource. */
  resourceArn?: string;
  /** The resource type. */
  resourceType?: string;
  /**
   * Information about the resource, in JSON format. Network Manager gets this information by
   * describing the resource using its Describe API call.
   */
  definition?: string;
  /** The value for the Name tag. */
  nameTag?: string;
  /** Indicates whether this is a middlebox appliance. */
  isMiddlebox?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkResourceSummarySchema: Schema<NetworkResourceSummary> = s.object<NetworkResourceSummary>(
  {
    registeredGatewayArn: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    definition: s.optional(s.string()),
    nameTag: s.optional(s.string()),
    isMiddlebox: s.optional(s.boolean()),
    _keysMap: {
      registeredGatewayArn: "RegisteredGatewayArn",
      resourceArn: "ResourceArn",
      resourceType: "ResourceType",
      definition: "Definition",
      nameTag: "NameTag",
      isMiddlebox: "IsMiddlebox",
    },
  },
  { additionalProperties: s.json() },
);
