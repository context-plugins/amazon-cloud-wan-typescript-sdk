import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action taken for the change event. */
export const ActionCoreNetworkChangeEvent = {
  Add: "ADD",
  Modify: "MODIFY",
  Remove: "REMOVE",
} as const;
export type ActionCoreNetworkChangeEvent =
  | (typeof ActionCoreNetworkChangeEvent)[keyof typeof ActionCoreNetworkChangeEvent]
  | (string & {});

export const actionCoreNetworkChangeEventSchema: EnumSchema<ActionCoreNetworkChangeEvent> =
  s.enumOf<ActionCoreNetworkChangeEvent>(ActionCoreNetworkChangeEvent);
