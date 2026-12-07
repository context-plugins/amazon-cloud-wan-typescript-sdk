import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bandwidthSchema, type Bandwidth } from "./bandwidth.js";
import {
  stateAwsNetworkManagerLinksApiSchema,
  type StateAwsNetworkManagerLinksApi,
} from "./state-aws-network-manager-links-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type Link = {
  /** The ID of the link. */
  linkId?: string;
  /** The Amazon Resource Name (ARN) of the link. */
  linkArn?: string;
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The ID of the site. */
  siteId?: string;
  /** The description of the link. */
  description?: string;
  /** The type of the link. */
  type?: string;
  bandwidth?: Bandwidth;
  /** The provider of the link. */
  provider?: string;
  /** The date and time that the link was created. */
  createdAt?: Date;
  /** The state of the link. */
  state?: StateAwsNetworkManagerLinksApi;
  /** The tags for the link. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkSchema: Schema<Link> = s.object<Link>(
  {
    linkId: s.optional(s.string()),
    linkArn: s.optional(s.string()),
    globalNetworkId: s.optional(s.string()),
    siteId: s.optional(s.string()),
    description: s.optional(s.string()),
    type: s.optional(s.string()),
    bandwidth: s.optional(s.lazy(() => bandwidthSchema)),
    provider: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateAwsNetworkManagerLinksApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      linkId: "LinkId",
      linkArn: "LinkArn",
      globalNetworkId: "GlobalNetworkId",
      siteId: "SiteId",
      description: "Description",
      type: "Type",
      bandwidth: "Bandwidth",
      provider: "Provider",
      createdAt: "CreatedAt",
      state: "State",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
