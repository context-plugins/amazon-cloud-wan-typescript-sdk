import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aliasCoreNetworkPolicyVersionSchema,
  type AliasCoreNetworkPolicyVersion,
} from "./alias-core-network-policy-version.js";
import {
  changeSetStateCoreNetworkPolicyVersionSchema,
  type ChangeSetStateCoreNetworkPolicyVersion,
} from "./change-set-state-core-network-policy-version.js";

export type CoreNetworkPolicyVersion = {
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** The ID of the policy version. */
  policyVersionId?: number;
  /** Whether a core network policy is the current policy or the most recently submitted policy. */
  alias?: AliasCoreNetworkPolicyVersion;
  /** The description of a core network policy version. */
  description?: string;
  /** The timestamp when a core network policy version was created. */
  createdAt?: Date;
  /** The status of the policy version change set. */
  changeSetState?: ChangeSetStateCoreNetworkPolicyVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkPolicyVersionSchema: Schema<CoreNetworkPolicyVersion> =
  s.object<CoreNetworkPolicyVersion>(
    {
      coreNetworkId: s.optional(s.string()),
      policyVersionId: s.optional(s.int()),
      alias: s.optional(s.lazy(() => aliasCoreNetworkPolicyVersionSchema)),
      description: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      changeSetState: s.optional(s.lazy(() => changeSetStateCoreNetworkPolicyVersionSchema)),
      _keysMap: {
        coreNetworkId: "CoreNetworkId",
        policyVersionId: "PolicyVersionId",
        alias: "Alias",
        description: "Description",
        createdAt: "CreatedAt",
        changeSetState: "ChangeSetState",
      },
    },
    { additionalProperties: s.json() },
  );
