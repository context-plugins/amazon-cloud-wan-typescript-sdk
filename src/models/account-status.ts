import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountStatus = {
  /** The ID of an account within the Amazon Web Services Organization. */
  accountId?: string;
  /** The status of SLR deployment for the account. */
  slrDeploymentStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountStatusSchema: Schema<AccountStatus> = s.object<AccountStatus>(
  {
    accountId: s.optional(s.string()),
    slrDeploymentStatus: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      slrDeploymentStatus: "SLRDeploymentStatus",
    },
  },
  { additionalProperties: s.json() },
);
