import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routeAnalysisEndpointOptionsSpecificationSchema,
  type RouteAnalysisEndpointOptionsSpecification,
} from "./route-analysis-endpoint-options-specification.js";

export type GlobalNetworksRouteAnalysesRequest = {
  source: RouteAnalysisEndpointOptionsSpecification;
  destination: RouteAnalysisEndpointOptionsSpecification;
  /** Indicates whether to analyze the return path. The default is false. */
  includeReturnPath?: boolean;
  /**
   * Indicates whether to include the location of middlebox appliances in the route analysis. The
   * default is false.
   */
  useMiddleboxes?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksRouteAnalysesRequestSchema: Schema<GlobalNetworksRouteAnalysesRequest> =
  s.object<GlobalNetworksRouteAnalysesRequest>(
    {
      source: routeAnalysisEndpointOptionsSpecificationSchema,
      destination: routeAnalysisEndpointOptionsSpecificationSchema,
      includeReturnPath: s.optional(s.boolean()),
      useMiddleboxes: s.optional(s.boolean()),
      _keysMap: {
        source: "Source",
        destination: "Destination",
        includeReturnPath: "IncludeReturnPath",
        useMiddleboxes: "UseMiddleboxes",
      },
    },
    { additionalProperties: s.json() },
  );
