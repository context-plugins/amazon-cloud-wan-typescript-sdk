import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationsServiceAccessRequest = {
  /** The action to take for the update request. This can be either ENABLE or DISABLE. */
  action: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationsServiceAccessRequestSchema: Schema<OrganizationsServiceAccessRequest> =
  s.object<OrganizationsServiceAccessRequest>(
    {
      action: s.string(),
      _keysMap: {
        action: "Action",
      },
    },
    { additionalProperties: s.json() },
  );
