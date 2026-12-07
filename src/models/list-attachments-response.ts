import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentSchema, type Attachment } from "./attachment.js";

export type ListAttachmentsResponse = {
  /** Describes the list of attachments. */
  attachments?: Attachment[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttachmentsResponseSchema: Schema<ListAttachmentsResponse> =
  s.object<ListAttachmentsResponse>(
    {
      attachments: s.optional(s.array(s.lazy(() => attachmentSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        attachments: "Attachments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
