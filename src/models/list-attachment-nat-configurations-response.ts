import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachmentNatConfigurationSchema,
  type AttachmentNatConfiguration,
} from "./attachment-nat-configuration.js";

export type ListAttachmentNatConfigurationsResponse = {
  /** The NAT configurations of the attachments. */
  attachmentNatConfigurations: AttachmentNatConfiguration[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttachmentNatConfigurationsResponseSchema: Schema<ListAttachmentNatConfigurationsResponse> =
  s.object<ListAttachmentNatConfigurationsResponse>(
    {
      attachmentNatConfigurations: s.array(s.lazy(() => attachmentNatConfigurationSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        attachmentNatConfigurations: "AttachmentNatConfigurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
