import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeAnalysisSchema, type RouteAnalysis } from "./route-analysis.js";

export type GetRouteAnalysisResponse = {
  routeAnalysis?: RouteAnalysis;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRouteAnalysisResponseSchema: Schema<GetRouteAnalysisResponse> =
  s.object<GetRouteAnalysisResponse>(
    {
      routeAnalysis: s.optional(s.lazy(() => routeAnalysisSchema)),
      _keysMap: {
        routeAnalysis: "RouteAnalysis",
      },
    },
    { additionalProperties: s.json() },
  );
