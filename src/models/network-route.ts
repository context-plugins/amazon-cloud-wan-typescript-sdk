import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkRouteDestinationSchema, type NetworkRouteDestination } from "./network-route-destination.js";
import { stateNetworkRouteSchema, type StateNetworkRoute } from "./state-network-route.js";
import { typeNetworkRouteSchema, type TypeNetworkRoute } from "./type-network-route.js";

export type NetworkRoute = {
  /** A unique identifier for the route, such as a CIDR block. */
  destinationCidrBlock?: string;
  /** The destinations. */
  destinations?: NetworkRouteDestination[];
  /** The ID of the prefix list. */
  prefixListId?: string;
  /** The route state. The possible values are active and blackhole. */
  state?: StateNetworkRoute;
  /**
   * The route type. The possible values are PROPAGATED, STATIC, and SYSTEM. A SYSTEM route is
   * installed by the core network for the NAT CIDR block of an attachment's NAT rule.
   */
  type?: TypeNetworkRoute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkRouteSchema: Schema<NetworkRoute> = s.object<NetworkRoute>(
  {
    destinationCidrBlock: s.optional(s.string()),
    destinations: s.optional(s.array(s.lazy(() => networkRouteDestinationSchema))),
    prefixListId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateNetworkRouteSchema)),
    type: s.optional(s.lazy(() => typeNetworkRouteSchema)),
    _keysMap: {
      destinationCidrBlock: "DestinationCidrBlock",
      destinations: "Destinations",
      prefixListId: "PrefixListId",
      state: "State",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
