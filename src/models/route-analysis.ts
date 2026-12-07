import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routeAnalysisEndpointOptionsSchema,
  type RouteAnalysisEndpointOptions,
} from "./route-analysis-endpoint-options.js";
import { routeAnalysisPathSchema, type RouteAnalysisPath } from "./route-analysis-path.js";
import { statusRouteAnalysisSchema, type StatusRouteAnalysis } from "./status-route-analysis.js";

export type RouteAnalysis = {
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The ID of the AWS account that created the route analysis. */
  ownerAccountId?: string;
  /** The ID of the route analysis. */
  routeAnalysisId?: string;
  /** The time that the analysis started. */
  startTimestamp?: Date;
  /** The status of the route analysis. */
  status?: StatusRouteAnalysis;
  source?: RouteAnalysisEndpointOptions;
  destination?: RouteAnalysisEndpointOptions;
  /**
   * Indicates whether to analyze the return path. The return path is not analyzed if the forward
   * path analysis does not succeed.
   */
  includeReturnPath?: boolean;
  /** Indicates whether to include the location of middlebox appliances in the route analysis. */
  useMiddleboxes?: boolean;
  forwardPath?: RouteAnalysisPath;
  returnPath?: RouteAnalysisPath;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeAnalysisSchema: Schema<RouteAnalysis> = s.object<RouteAnalysis>(
  {
    globalNetworkId: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    routeAnalysisId: s.optional(s.string()),
    startTimestamp: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusRouteAnalysisSchema)),
    source: s.optional(s.lazy(() => routeAnalysisEndpointOptionsSchema)),
    destination: s.optional(s.lazy(() => routeAnalysisEndpointOptionsSchema)),
    includeReturnPath: s.optional(s.boolean()),
    useMiddleboxes: s.optional(s.boolean()),
    forwardPath: s.optional(s.lazy(() => routeAnalysisPathSchema)),
    returnPath: s.optional(s.lazy(() => routeAnalysisPathSchema)),
    _keysMap: {
      globalNetworkId: "GlobalNetworkId",
      ownerAccountId: "OwnerAccountId",
      routeAnalysisId: "RouteAnalysisId",
      startTimestamp: "StartTimestamp",
      status: "Status",
      source: "Source",
      destination: "Destination",
      includeReturnPath: "IncludeReturnPath",
      useMiddleboxes: "UseMiddleboxes",
      forwardPath: "ForwardPath",
      returnPath: "ReturnPath",
    },
  },
  { additionalProperties: s.json() },
);
