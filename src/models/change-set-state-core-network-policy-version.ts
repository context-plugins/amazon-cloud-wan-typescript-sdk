import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the policy version change set. */
export const ChangeSetStateCoreNetworkPolicyVersion = {
  PendingGeneration: "PENDING_GENERATION",
  FailedGeneration: "FAILED_GENERATION",
  ReadyToExecute: "READY_TO_EXECUTE",
  Executing: "EXECUTING",
  ExecutionSucceeded: "EXECUTION_SUCCEEDED",
  OutOfDate: "OUT_OF_DATE",
} as const;
export type ChangeSetStateCoreNetworkPolicyVersion =
  | (typeof ChangeSetStateCoreNetworkPolicyVersion)[keyof typeof ChangeSetStateCoreNetworkPolicyVersion]
  | (string & {});

export const changeSetStateCoreNetworkPolicyVersionSchema: EnumSchema<ChangeSetStateCoreNetworkPolicyVersion> =
  s.enumOf<ChangeSetStateCoreNetworkPolicyVersion>(ChangeSetStateCoreNetworkPolicyVersion);
