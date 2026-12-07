import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { coreNetworkChangeValuesSchema, type CoreNetworkChangeValues } from "./core-network-change-values.js";
import { typeCoreNetworkChangeSchema, type TypeCoreNetworkChange } from "./type-core-network-change.js";

export type CoreNetworkChange = {
  /** The type of change. */
  type?: TypeCoreNetworkChange;
  /** The action to take for a core network. */
  action?: Action;
  /** The resource identifier. */
  identifier?: string;
  previousValues?: CoreNetworkChangeValues;
  newValues?: CoreNetworkChangeValues;
  /**
   * Uniquely identifies the path for a change within the changeset. For example, the IdentifierPath
   * for a core network segment change might be "CORE_NETWORK_SEGMENT/us-east-1/devsegment".
   */
  identifierPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkChangeSchema: Schema<CoreNetworkChange> = s.object<CoreNetworkChange>(
  {
    type: s.optional(s.lazy(() => typeCoreNetworkChangeSchema)),
    action: s.optional(s.lazy(() => actionSchema)),
    identifier: s.optional(s.string()),
    previousValues: s.optional(s.lazy(() => coreNetworkChangeValuesSchema)),
    newValues: s.optional(s.lazy(() => coreNetworkChangeValuesSchema)),
    identifierPath: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      action: "Action",
      identifier: "Identifier",
      previousValues: "PreviousValues",
      newValues: "NewValues",
      identifierPath: "IdentifierPath",
    },
  },
  { additionalProperties: s.json() },
);
