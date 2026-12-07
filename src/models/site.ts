import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";
import {
  stateAwsNetworkManagerSitesApiSchema,
  type StateAwsNetworkManagerSitesApi,
} from "./state-aws-network-manager-sites-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type Site = {
  /** The ID of the site. */
  siteId?: string;
  /** The Amazon Resource Name (ARN) of the site. */
  siteArn?: string;
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The description of the site. */
  description?: string;
  location?: Location;
  /** The date and time that the site was created. */
  createdAt?: Date;
  /** The state of the site. */
  state?: StateAwsNetworkManagerSitesApi;
  /** The tags for the site. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteSchema: Schema<Site> = s.object<Site>(
  {
    siteId: s.optional(s.string()),
    siteArn: s.optional(s.string()),
    globalNetworkId: s.optional(s.string()),
    description: s.optional(s.string()),
    location: s.optional(s.lazy(() => locationSchema)),
    createdAt: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateAwsNetworkManagerSitesApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      siteId: "SiteId",
      siteArn: "SiteArn",
      globalNetworkId: "GlobalNetworkId",
      description: "Description",
      location: "Location",
      createdAt: "CreatedAt",
      state: "State",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
