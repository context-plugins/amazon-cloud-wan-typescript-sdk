import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NatRuleRequest = {
  /** The rule number, from 1 to 32766. Each rule number must be unique for the attachment. */
  ruleNumber: number;
  /**
   * The IPv4 CIDR block to match against the source address of traffic from the attachment. The
   * CIDR block can't overlap with the multicast range (224.0.0.0/4).
   */
  matchSourceCidr: string;
  /**
   * The IPv4 CIDR block to translate matching source addresses to. The prefix length must be the
   * same as the prefix length of MatchSourceCidr. The CIDR block must be within a private (RFC
   * 1918) or shared address space (RFC 6598) range. The CIDR blocks of the NAT rules of an
   * attachment can't overlap with each other.
   */
  natCidr: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natRuleRequestSchema: Schema<NatRuleRequest> = s.object<NatRuleRequest>(
  {
    ruleNumber: s.int(),
    matchSourceCidr: s.string(),
    natCidr: s.string(),
    _keysMap: {
      ruleNumber: "RuleNumber",
      matchSourceCidr: "MatchSourceCidr",
      natCidr: "NatCidr",
    },
  },
  { additionalProperties: s.json() },
);
