import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountStatusSchema, type AccountStatus } from "./account-status.js";

export type OrganizationStatus = {
  /** The ID of an Amazon Web Services Organization. */
  organizationId?: string;
  /** The status of the organization's AWS service access. This will be ENABLED or DISABLED. */
  organizationAwsServiceAccessStatus?: string;
  /**
   * The status of the SLR deployment for the account. This will be either SUCCEEDED or IN_PROGRESS.
   */
  slrDeploymentStatus?: string;
  /**
   * The current service-linked role (SLR) deployment status for an Amazon Web Services
   * Organization's accounts. This will be either SUCCEEDED or IN_PROGRESS.
   */
  accountStatusList?: AccountStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationStatusSchema: Schema<OrganizationStatus> = s.object<OrganizationStatus>(
  {
    organizationId: s.optional(s.string()),
    organizationAwsServiceAccessStatus: s.optional(s.string()),
    slrDeploymentStatus: s.optional(s.string()),
    accountStatusList: s.optional(s.array(s.lazy(() => accountStatusSchema))),
    _keysMap: {
      organizationId: "OrganizationId",
      organizationAwsServiceAccessStatus: "OrganizationAwsServiceAccessStatus",
      slrDeploymentStatus: "SLRDeploymentStatus",
      accountStatusList: "AccountStatusList",
    },
  },
  { additionalProperties: s.json() },
);
