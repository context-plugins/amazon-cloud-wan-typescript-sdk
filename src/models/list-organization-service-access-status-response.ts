import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationStatusSchema, type OrganizationStatus } from "./organization-status.js";

export type ListOrganizationServiceAccessStatusResponse = {
  organizationStatus?: OrganizationStatus;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOrganizationServiceAccessStatusResponseSchema: Schema<ListOrganizationServiceAccessStatusResponse> =
  s.object<ListOrganizationServiceAccessStatusResponse>(
    {
      organizationStatus: s.optional(s.lazy(() => organizationStatusSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationStatus: "OrganizationStatus",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
