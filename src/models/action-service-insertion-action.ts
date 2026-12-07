import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action the service insertion takes for traffic. send-via sends east-west traffic between
 * attachments. send-to sends north-south traffic to the security appliance, and then from that to
 * either the Internet or to an on-premesis location.
 */
export const ActionServiceInsertionAction = {
  SendVia: "send-via",
  SendTo: "send-to",
} as const;
export type ActionServiceInsertionAction =
  | (typeof ActionServiceInsertionAction)[keyof typeof ActionServiceInsertionAction]
  | (string & {});

export const actionServiceInsertionActionSchema: EnumSchema<ActionServiceInsertionAction> =
  s.enumOf<ActionServiceInsertionAction>(ActionServiceInsertionAction);
