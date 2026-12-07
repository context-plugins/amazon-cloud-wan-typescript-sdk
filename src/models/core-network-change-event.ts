import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionCoreNetworkChangeEventSchema,
  type ActionCoreNetworkChangeEvent,
} from "./action-core-network-change-event.js";
import {
  coreNetworkChangeEventValuesSchema,
  type CoreNetworkChangeEventValues,
} from "./core-network-change-event-values.js";
import {
  statusCoreNetworkChangeEventSchema,
  type StatusCoreNetworkChangeEvent,
} from "./status-core-network-change-event.js";
import {
  typeCoreNetworkChangeEventSchema,
  type TypeCoreNetworkChangeEvent,
} from "./type-core-network-change-event.js";

export type CoreNetworkChangeEvent = {
  /** Describes the type of change event. */
  type?: TypeCoreNetworkChangeEvent;
  /** The action taken for the change event. */
  action?: ActionCoreNetworkChangeEvent;
  /**
   * Uniquely identifies the path for a change within the changeset. For example, the IdentifierPath
   * for a core network segment change might be "CORE_NETWORK_SEGMENT/us-east-1/devsegment".
   */
  identifierPath?: string;
  /** The timestamp for an event change in status. */
  eventTime?: Date;
  /** The status of the core network change event. */
  status?: StatusCoreNetworkChangeEvent;
  values?: CoreNetworkChangeEventValues;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkChangeEventSchema: Schema<CoreNetworkChangeEvent> = s.object<CoreNetworkChangeEvent>(
  {
    type: s.optional(s.lazy(() => typeCoreNetworkChangeEventSchema)),
    action: s.optional(s.lazy(() => actionCoreNetworkChangeEventSchema)),
    identifierPath: s.optional(s.string()),
    eventTime: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusCoreNetworkChangeEventSchema)),
    values: s.optional(s.lazy(() => coreNetworkChangeEventValuesSchema)),
    _keysMap: {
      type: "Type",
      action: "Action",
      identifierPath: "IdentifierPath",
      eventTime: "EventTime",
      status: "Status",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
