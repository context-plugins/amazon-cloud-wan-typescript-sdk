import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aliasSchema, type Alias } from "./alias.js";
import { changeSetStateSchema, type ChangeSetState } from "./change-set-state.js";
import { coreNetworkPolicyErrorSchema, type CoreNetworkPolicyError } from "./core-network-policy-error.js";

export type CoreNetworkPolicy = {
  /** The ID of a core network. */
  coreNetworkId?: string;
  /** The ID of the policy version. */
  policyVersionId?: number;
  /**
   * Whether a core network policy is the current LIVE policy or the most recently submitted policy.
   */
  alias?: Alias;
  /** The description of a core network policy. */
  description?: string;
  /** The timestamp when a core network policy was created. */
  createdAt?: Date;
  /** The state of a core network policy. */
  changeSetState?: ChangeSetState;
  /** Describes any errors in a core network policy. */
  policyErrors?: CoreNetworkPolicyError[];
  /** Describes a core network policy. */
  policyDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkPolicySchema: Schema<CoreNetworkPolicy> = s.object<CoreNetworkPolicy>(
  {
    coreNetworkId: s.optional(s.string()),
    policyVersionId: s.optional(s.int()),
    alias: s.optional(s.lazy(() => aliasSchema)),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    changeSetState: s.optional(s.lazy(() => changeSetStateSchema)),
    policyErrors: s.optional(s.array(s.lazy(() => coreNetworkPolicyErrorSchema))),
    policyDocument: s.optional(s.string()),
    _keysMap: {
      coreNetworkId: "CoreNetworkId",
      policyVersionId: "PolicyVersionId",
      alias: "Alias",
      description: "Description",
      createdAt: "CreatedAt",
      changeSetState: "ChangeSetState",
      policyErrors: "PolicyErrors",
      policyDocument: "PolicyDocument",
    },
  },
  { additionalProperties: s.json() },
);
