import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededExceptionError = {
  /** The error message. */
  message: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The resource type. */
  resourceType?: string;
  /** The limit code. */
  limitCode: string;
  /** The service code. */
  serviceCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionErrorSchema: Schema<ServiceQuotaExceededExceptionError> =
  s.object<ServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      limitCode: s.string(),
      serviceCode: s.string(),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        limitCode: "LimitCode",
        serviceCode: "ServiceCode",
      },
    },
    { additionalProperties: s.json() },
  );
