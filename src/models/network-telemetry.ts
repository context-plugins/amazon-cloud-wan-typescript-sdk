import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionHealthSchema, type ConnectionHealth } from "./connection-health.js";

export type NetworkTelemetry = {
  /** The ARN of the gateway. */
  registeredGatewayArn?: string;
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** The Amazon Web Services Region. */
  awsRegion?: string;
  /** The Amazon Web Services account ID. */
  accountId?: string;
  /** The resource type. */
  resourceType?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The ARN of the resource. */
  resourceArn?: string;
  /** The address. */
  address?: string;
  health?: ConnectionHealth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkTelemetrySchema: Schema<NetworkTelemetry> = s.object<NetworkTelemetry>(
  {
    registeredGatewayArn: s.optional(s.string()),
    coreNetworkId: s.optional(s.string()),
    awsRegion: s.optional(s.string()),
    accountId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    address: s.optional(s.string()),
    health: s.optional(s.lazy(() => connectionHealthSchema)),
    _keysMap: {
      registeredGatewayArn: "RegisteredGatewayArn",
      coreNetworkId: "CoreNetworkId",
      awsRegion: "AwsRegion",
      accountId: "AccountId",
      resourceType: "ResourceType",
      resourceId: "ResourceId",
      resourceArn: "ResourceArn",
      address: "Address",
      health: "Health",
    },
  },
  { additionalProperties: s.json() },
);
