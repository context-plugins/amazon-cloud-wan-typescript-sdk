import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonCodeSchema, type ReasonCode } from "./reason-code.js";
import { resultCodeSchema, type ResultCode } from "./result-code.js";

export type RouteAnalysisCompletion = {
  /** The result of the analysis. If the status is NOT_CONNECTED, check the reason code. */
  resultCode?: ResultCode;
  /**
   * The reason code. Available only if a connection is not found.
   * BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND - Found a black hole route with the destination CIDR
   * block. CYCLIC_PATH_DETECTED - Found the same resource multiple times while traversing the path.
   * INACTIVE_ROUTE_FOR_DESTINATION_FOUND - Found an inactive route with the destination CIDR block.
   * MAX_HOPS_EXCEEDED - Analysis exceeded 64 hops without finding the destination. ROUTE_NOT_FOUND
   * - Cannot find a route table with the destination CIDR block. TGW_ATTACH_ARN_NO_MATCH - Found an
   * attachment, but not with the correct destination ARN. TGW_ATTACH
   */
  reasonCode?: ReasonCode;
  /** Additional information about the path. Available only if a connection is not found. */
  reasonContext?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeAnalysisCompletionSchema: Schema<RouteAnalysisCompletion> =
  s.object<RouteAnalysisCompletion>(
    {
      resultCode: s.optional(s.lazy(() => resultCodeSchema)),
      reasonCode: s.optional(s.lazy(() => reasonCodeSchema)),
      reasonContext: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        resultCode: "ResultCode",
        reasonCode: "ReasonCode",
        reasonContext: "ReasonContext",
      },
    },
    { additionalProperties: s.json() },
  );
