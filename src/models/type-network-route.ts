import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The route type. The possible values are PROPAGATED, STATIC, and SYSTEM. A SYSTEM route is
 * installed by the core network for the NAT CIDR block of an attachment's NAT rule.
 */
export const TypeNetworkRoute = {
  Propagated: "PROPAGATED",
  Static: "STATIC",
  System: "SYSTEM",
} as const;
export type TypeNetworkRoute = (typeof TypeNetworkRoute)[keyof typeof TypeNetworkRoute] | (string & {});

export const typeNetworkRouteSchema: EnumSchema<TypeNetworkRoute> =
  s.enumOf<TypeNetworkRoute>(TypeNetworkRoute);
