import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcOptions = {
  /** Indicates whether IPv6 is supported. */
  ipv6Support?: boolean;
  /**
   * Indicates whether appliance mode is supported. If enabled, traffic flow between a source and
   * destination use the same Availability Zone for the VPC attachment for the lifetime of that
   * flow. The default value is false.
   */
  applianceModeSupport?: boolean;
  /** Indicates whether DNS is supported. */
  dnsSupport?: boolean;
  /**
   * Indicates whether security group referencing is enabled for this VPC attachment. The default is
   * true. However, at the core network policy-level the default is set to false.
   */
  securityGroupReferencingSupport?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcOptionsSchema: Schema<VpcOptions> = s.object<VpcOptions>(
  {
    ipv6Support: s.optional(s.boolean()),
    applianceModeSupport: s.optional(s.boolean()),
    dnsSupport: s.optional(s.boolean()),
    securityGroupReferencingSupport: s.optional(s.boolean()),
    _keysMap: {
      ipv6Support: "Ipv6Support",
      applianceModeSupport: "ApplianceModeSupport",
      dnsSupport: "DnsSupport",
      securityGroupReferencingSupport: "SecurityGroupReferencingSupport",
    },
  },
  { additionalProperties: s.json() },
);
