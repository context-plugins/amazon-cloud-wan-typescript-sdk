import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkAssociationSchema, type LinkAssociation } from "./link-association.js";

export type GetLinkAssociationsResponse = {
  /** The link associations. */
  linkAssociations?: LinkAssociation[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLinkAssociationsResponseSchema: Schema<GetLinkAssociationsResponse> =
  s.object<GetLinkAssociationsResponse>(
    {
      linkAssociations: s.optional(s.array(s.lazy(() => linkAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        linkAssociations: "LinkAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
