import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingInformationNextHopSchema,
  type RoutingInformationNextHop,
} from "./routing-information-next-hop.js";

export type CoreNetworkRoutingInformation = {
  /** The IP prefix for the route. */
  prefix?: string;
  nextHop?: RoutingInformationNextHop;
  /** The BGP local preference value for the route. */
  localPreference?: string;
  /** The BGP Multi-Exit Discriminator (MED) value for the route. */
  med?: string;
  /** The BGP AS path for the route. */
  asPath?: string[];
  /** The BGP community values for the route. */
  communities?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkRoutingInformationSchema: Schema<CoreNetworkRoutingInformation> =
  s.object<CoreNetworkRoutingInformation>(
    {
      prefix: s.optional(s.string()),
      nextHop: s.optional(s.lazy(() => routingInformationNextHopSchema)),
      localPreference: s.optional(s.string()),
      med: s.optional(s.string()),
      asPath: s.optional(s.array(s.string())),
      communities: s.optional(s.array(s.string())),
      _keysMap: {
        prefix: "Prefix",
        nextHop: "NextHop",
        localPreference: "LocalPreference",
        med: "Med",
        asPath: "AsPath",
        communities: "Communities",
      },
    },
    { additionalProperties: s.json() },
  );
