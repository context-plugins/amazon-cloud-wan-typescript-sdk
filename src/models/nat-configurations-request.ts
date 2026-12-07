import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NatConfigurationsRequest = {
  /**
   * The ID of a core network. Returns the NAT configurations of attachments in the core network
   * that support NAT.
   */
  coreNetworkId?: string;
  /**
   * The ID of an attachment. Returns the NAT configuration of the specified attachment. If you
   * specify both an attachment ID and a core network ID, the attachment ID is used.
   */
  attachmentId?: string;
  /**
   * The filters to apply to the results. Values for the same filter are joined with OR, and
   * different filters are joined with AND. You can specify up to 10 filter values in total. The
   * following filters are supported: nat-gateway-support: The state of NAT gateway support on the
   * attachment, for example ENABLED. nat-system-route-support: Whether system routes are installed
   * for the attachment, true or false. rule-number: The rule number of a NAT rule.
   * match-source-cidr: The source CIDR block of a NAT rule. The value must exactly match the CIDR
   * block of the rule. nat-cidr: The NAT CIDR block of a NAT r
   */
  filters?: Record<string, unknown>;
  /** The maximum number of results to return. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natConfigurationsRequestSchema: Schema<NatConfigurationsRequest> =
  s.object<NatConfigurationsRequest>(
    {
      coreNetworkId: s.optional(s.string()),
      attachmentId: s.optional(s.string()),
      filters: s.optional(s.record(s.string(), s.unknown())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        attachmentId: "AttachmentId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
