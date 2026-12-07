import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AliasGetCoreNetworkPolicy = {
  Live: "LIVE",
  Latest: "LATEST",
} as const;
export type AliasGetCoreNetworkPolicy =
  | (typeof AliasGetCoreNetworkPolicy)[keyof typeof AliasGetCoreNetworkPolicy]
  | (string & {});

export const aliasGetCoreNetworkPolicySchema: EnumSchema<AliasGetCoreNetworkPolicy> =
  s.enumOf<AliasGetCoreNetworkPolicy>(AliasGetCoreNetworkPolicy);
