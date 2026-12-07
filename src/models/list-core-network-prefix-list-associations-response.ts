import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prefixListAssociationSchema, type PrefixListAssociation } from "./prefix-list-association.js";

export type ListCoreNetworkPrefixListAssociationsResponse = {
  /** The list of prefix list associations for the core network. */
  prefixListAssociations?: PrefixListAssociation[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCoreNetworkPrefixListAssociationsResponseSchema: Schema<ListCoreNetworkPrefixListAssociationsResponse> =
  s.object<ListCoreNetworkPrefixListAssociationsResponse>(
    {
      prefixListAssociations: s.optional(s.array(s.lazy(() => prefixListAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        prefixListAssociations: "PrefixListAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
