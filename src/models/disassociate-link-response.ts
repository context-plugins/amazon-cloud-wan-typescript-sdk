import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkAssociationSchema, type LinkAssociation } from "./link-association.js";

export type DisassociateLinkResponse = {
  linkAssociation?: LinkAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateLinkResponseSchema: Schema<DisassociateLinkResponse> =
  s.object<DisassociateLinkResponse>(
    {
      linkAssociation: s.optional(s.lazy(() => linkAssociationSchema)),
      _keysMap: {
        linkAssociation: "LinkAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
