import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectAttachmentOptionsSchema,
  type ConnectAttachmentOptions,
} from "./connect-attachment-options.js";
import {
  natGatewaySupportConnectAttachmentsRequestSchema,
  type NatGatewaySupportConnectAttachmentsRequest,
} from "./nat-gateway-support-connect-attachments-request.js";
import { natRuleRequestSchema, type NatRuleRequest } from "./nat-rule-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type ConnectAttachmentsRequest = {
  /** The ID of a core network where you want to create the attachment. */
  coreNetworkId: string;
  /** The Region where the edge is located. */
  edgeLocation: string;
  /** The ID of the attachment between the two connections. */
  transportAttachmentId: string;
  /** The routing policy label to apply to the Connect attachment for traffic routing decisions. */
  routingPolicyLabel?: string;
  /**
   * Specifies whether to enable NAT gateway support on the Connect attachment. NAT is supported
   * only on Connect attachments that use the GRE tunnel protocol. Tunnel-less Connect attachments
   * aren't supported. To enable NAT gateway support, you must also specify at least one NAT rule.
   * If you don't specify a value, NAT gateway support is disabled. Only the core network owner can
   * configure NAT on an attachment.
   */
  natGatewaySupport?: NatGatewaySupportConnectAttachmentsRequest;
  /** The NAT rules for the Connect attachment, up to 50 rules. */
  natGatewayRules?: NatRuleRequest[];
  options: ConnectAttachmentOptions;
  /** The list of key-value tags associated with the request. */
  tags?: Tag[];
  /** The client token associated with the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectAttachmentsRequestSchema: Schema<ConnectAttachmentsRequest> =
  s.object<ConnectAttachmentsRequest>(
    {
      coreNetworkId: s.string(),
      edgeLocation: s.string(),
      transportAttachmentId: s.string(),
      routingPolicyLabel: s.optional(s.string()),
      natGatewaySupport: s.optional(s.lazy(() => natGatewaySupportConnectAttachmentsRequestSchema)),
      natGatewayRules: s.optional(s.array(s.lazy(() => natRuleRequestSchema))),
      options: connectAttachmentOptionsSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        edgeLocation: "EdgeLocation",
        transportAttachmentId: "TransportAttachmentId",
        routingPolicyLabel: "RoutingPolicyLabel",
        natGatewaySupport: "NatGatewaySupport",
        natGatewayRules: "NatGatewayRules",
        options: "Options",
        tags: "Tags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
