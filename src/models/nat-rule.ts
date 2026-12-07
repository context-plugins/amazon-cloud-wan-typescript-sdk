import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateNatRuleSchema, type StateNatRule } from "./state-nat-rule.js";

export type NatRule = {
  /**
   * The rule number. Rule numbers identify the rules of an attachment and don't set the order in
   * which rules are evaluated.
   */
  ruleNumber?: number;
  /** The source CIDR block that the rule matches for traffic from the attachment. */
  matchSourceCidr?: string;
  /** The CIDR block that matching source addresses are translated to. */
  natCidr?: string;
  /**
   * The state of the NAT rule. The possible values are the following: CREATING: The rule is being
   * created. MODIFYING: The rule is being modified. DELETING: The rule is being deleted.
   * ACTIVATING: NAT gateway support is being enabled, and the rule is being applied. ACTIVATED: NAT
   * gateway support is enabled, and the rule is applied. DEACTIVATING: NAT gateway support is being
   * disabled, and the rule is being removed from use. DEACTIVATED: NAT gateway support is disabled,
   * and the rule isn't applied. FAILED: The attachment failed to be created, and the rule isn't
   * applied. PENDING_ATTACHMENT_ACCEPTANCE: T
   */
  state?: StateNatRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natRuleSchema: Schema<NatRule> = s.object<NatRule>(
  {
    ruleNumber: s.optional(s.int()),
    matchSourceCidr: s.optional(s.string()),
    natCidr: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateNatRuleSchema)),
    _keysMap: {
      ruleNumber: "RuleNumber",
      matchSourceCidr: "MatchSourceCidr",
      natCidr: "NatCidr",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
