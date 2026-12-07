import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeGlobalNetworksNetworkRoutesRequest = {
  Propagated: "PROPAGATED",
  Static: "STATIC",
  System: "SYSTEM",
} as const;
export type TypeGlobalNetworksNetworkRoutesRequest =
  | (typeof TypeGlobalNetworksNetworkRoutesRequest)[keyof typeof TypeGlobalNetworksNetworkRoutesRequest]
  | (string & {});

export const typeGlobalNetworksNetworkRoutesRequestSchema: EnumSchema<TypeGlobalNetworksNetworkRoutesRequest> =
  s.enumOf<TypeGlobalNetworksNetworkRoutesRequest>(TypeGlobalNetworksNetworkRoutesRequest);
