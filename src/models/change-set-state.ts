import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of a core network policy. */
export const ChangeSetState = {
  PendingGeneration: "PENDING_GENERATION",
  FailedGeneration: "FAILED_GENERATION",
  ReadyToExecute: "READY_TO_EXECUTE",
  Executing: "EXECUTING",
  ExecutionSucceeded: "EXECUTION_SUCCEEDED",
  OutOfDate: "OUT_OF_DATE",
} as const;
export type ChangeSetState = (typeof ChangeSetState)[keyof typeof ChangeSetState] | (string & {});

export const changeSetStateSchema: EnumSchema<ChangeSetState> = s.enumOf<ChangeSetState>(ChangeSetState);
