import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceNotFoundExceptionError = {
  message: string;
  /** The ID of the resource. */
  resourceId: string;
  /** The resource type. */
  resourceType: string;
  /** The specified resource could not be found. */
  context?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceNotFoundExceptionErrorSchema: Schema<ResourceNotFoundExceptionError> =
  s.object<ResourceNotFoundExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      context: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        context: "Context",
      },
    },
    { additionalProperties: s.json() },
  );
