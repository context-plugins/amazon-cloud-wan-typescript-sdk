import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol used for the attachment connection. */
export const ProtocolAwsNetworkManagerOperationsApi = {
  Gre: "GRE",
  NoEncap: "NO_ENCAP",
} as const;
export type ProtocolAwsNetworkManagerOperationsApi =
  | (typeof ProtocolAwsNetworkManagerOperationsApi)[keyof typeof ProtocolAwsNetworkManagerOperationsApi]
  | (string & {});

export const protocolAwsNetworkManagerOperationsApiSchema: EnumSchema<ProtocolAwsNetworkManagerOperationsApi> =
  s.enumOf<ProtocolAwsNetworkManagerOperationsApi>(ProtocolAwsNetworkManagerOperationsApi);
