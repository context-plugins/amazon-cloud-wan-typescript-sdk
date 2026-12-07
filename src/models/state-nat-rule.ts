import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the NAT rule. The possible values are the following: CREATING: The rule is being
 * created. MODIFYING: The rule is being modified. DELETING: The rule is being deleted. ACTIVATING:
 * NAT gateway support is being enabled, and the rule is being applied. ACTIVATED: NAT gateway
 * support is enabled, and the rule is applied. DEACTIVATING: NAT gateway support is being disabled,
 * and the rule is being removed from use. DEACTIVATED: NAT gateway support is disabled, and the
 * rule isn't applied. FAILED: The attachment failed to be created, and the rule isn't applied.
 * PENDING_ATTACHMENT_ACCEPTANCE: T
 */
export const StateNatRule = {
  Creating: "CREATING",
  Modifying: "MODIFYING",
  Deleting: "DELETING",
  Activated: "ACTIVATED",
  Activating: "ACTIVATING",
  Deactivated: "DEACTIVATED",
  Deactivating: "DEACTIVATING",
  Failed: "FAILED",
  PendingAttachmentAcceptance: "PENDING_ATTACHMENT_ACCEPTANCE",
} as const;
export type StateNatRule = (typeof StateNatRule)[keyof typeof StateNatRule] | (string & {});

export const stateNatRuleSchema: EnumSchema<StateNatRule> = s.enumOf<StateNatRule>(StateNatRule);
