import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PermissionsErrorContext = {
  /** The missing permissions. */
  missingPermission?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionsErrorContextSchema: Schema<PermissionsErrorContext> =
  s.object<PermissionsErrorContext>(
    {
      missingPermission: s.optional(s.string()),
      _keysMap: {
        missingPermission: "MissingPermission",
      },
    },
    { additionalProperties: s.json() },
  );
