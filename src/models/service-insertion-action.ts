import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionServiceInsertionActionSchema,
  type ActionServiceInsertionAction,
} from "./action-service-insertion-action.js";
import { modeSchema, type Mode } from "./mode.js";
import { viaSchema, type Via } from "./via.js";
import { whenSentToSchema, type WhenSentTo } from "./when-sent-to.js";

export type ServiceInsertionAction = {
  /**
   * The action the service insertion takes for traffic. send-via sends east-west traffic between
   * attachments. send-to sends north-south traffic to the security appliance, and then from that to
   * either the Internet or to an on-premesis location.
   */
  action?: ActionServiceInsertionAction;
  /**
   * Describes the mode packets take for the send-via action. This is not used when the action is
   * send-to. dual-hop packets traverse attachments in both the source to the destination core
   * network edges. This mode requires that an inspection attachment must be present in all Regions
   * of the service insertion-enabled segments. For single-hop, packets traverse a single
   * intermediate inserted attachment. You can use EdgeOverride to specify a specific edge to use.
   */
  mode?: Mode;
  whenSentTo?: WhenSentTo;
  via?: Via;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceInsertionActionSchema: Schema<ServiceInsertionAction> = s.object<ServiceInsertionAction>(
  {
    action: s.optional(s.lazy(() => actionServiceInsertionActionSchema)),
    mode: s.optional(s.lazy(() => modeSchema)),
    whenSentTo: s.optional(s.lazy(() => whenSentToSchema)),
    via: s.optional(s.lazy(() => viaSchema)),
    _keysMap: {
      action: "Action",
      mode: "Mode",
      whenSentTo: "WhenSentTo",
      via: "Via",
    },
  },
  { additionalProperties: s.json() },
);
