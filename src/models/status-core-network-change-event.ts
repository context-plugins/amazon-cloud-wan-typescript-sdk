import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the core network change event. */
export const StatusCoreNetworkChangeEvent = {
  NotStarted: "NOT_STARTED",
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type StatusCoreNetworkChangeEvent =
  | (typeof StatusCoreNetworkChangeEvent)[keyof typeof StatusCoreNetworkChangeEvent]
  | (string & {});

export const statusCoreNetworkChangeEventSchema: EnumSchema<StatusCoreNetworkChangeEvent> =
  s.enumOf<StatusCoreNetworkChangeEvent>(StatusCoreNetworkChangeEvent);
