import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code for the state reason. */
export const CodeAwsNetworkManagerTransitGatewayRegistrationsApi = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Failed: "FAILED",
} as const;
export type CodeAwsNetworkManagerTransitGatewayRegistrationsApi =
  | (typeof CodeAwsNetworkManagerTransitGatewayRegistrationsApi)[keyof typeof CodeAwsNetworkManagerTransitGatewayRegistrationsApi]
  | (string & {});

export const codeAwsNetworkManagerTransitGatewayRegistrationsApiSchema: EnumSchema<CodeAwsNetworkManagerTransitGatewayRegistrationsApi> =
  s.enumOf<CodeAwsNetworkManagerTransitGatewayRegistrationsApi>(
    CodeAwsNetworkManagerTransitGatewayRegistrationsApi,
  );
