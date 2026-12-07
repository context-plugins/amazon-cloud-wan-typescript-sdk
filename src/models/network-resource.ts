import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type NetworkResource = {
  /** The ARN of the gateway. */
  registeredGatewayArn?: string;
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** The Amazon Web Services Region. */
  awsRegion?: string;
  /** The Amazon Web Services account ID. */
  accountId?: string;
  /**
   * The resource type. The following are the supported resource types for Direct Connect: dxcon
   * dx-gateway dx-vif The following are the supported resource types for Network Manager:
   * attachment connect-peer connection core-network device link peering site The following are the
   * supported resource types for Amazon VPC: customer-gateway transit-gateway
   * transit-gateway-attachment transit-gateway-connect-peer transit-gateway-route-table
   * vpn-connection
   */
  resourceType?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The ARN of the resource. */
  resourceArn?: string;
  /**
   * Information about the resource, in JSON format. Network Manager gets this information by
   * describing the resource using its Describe API call.
   */
  definition?: string;
  /** The time that the resource definition was retrieved. */
  definitionTimestamp?: Date;
  /** The tags. */
  tags?: Tag[];
  /** The resource metadata. */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkResourceSchema: Schema<NetworkResource> = s.object<NetworkResource>(
  {
    registeredGatewayArn: s.optional(s.string()),
    coreNetworkId: s.optional(s.string()),
    awsRegion: s.optional(s.string()),
    accountId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    definition: s.optional(s.string()),
    definitionTimestamp: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    metadata: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      registeredGatewayArn: "RegisteredGatewayArn",
      coreNetworkId: "CoreNetworkId",
      awsRegion: "AwsRegion",
      accountId: "AccountId",
      resourceType: "ResourceType",
      resourceId: "ResourceId",
      resourceArn: "ResourceArn",
      definition: "Definition",
      definitionTimestamp: "DefinitionTimestamp",
      tags: "Tags",
      metadata: "Metadata",
    },
  },
  { additionalProperties: s.json() },
);
