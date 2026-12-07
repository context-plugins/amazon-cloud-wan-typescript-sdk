import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationStatusSchema, type OrganizationStatus } from "./organization-status.js";

export type StartOrganizationServiceAccessUpdateResponse = {
  organizationStatus?: OrganizationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startOrganizationServiceAccessUpdateResponseSchema: Schema<StartOrganizationServiceAccessUpdateResponse> =
  s.object<StartOrganizationServiceAccessUpdateResponse>(
    {
      organizationStatus: s.optional(s.lazy(() => organizationStatusSchema)),
      _keysMap: {
        organizationStatus: "OrganizationStatus",
      },
    },
    { additionalProperties: s.json() },
  );
