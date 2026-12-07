import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pathComponentSchema, type PathComponent } from "./path-component.js";
import { routeAnalysisCompletionSchema, type RouteAnalysisCompletion } from "./route-analysis-completion.js";

export type RouteAnalysisPath = {
  completionStatus?: RouteAnalysisCompletion;
  /** The route analysis path. */
  path?: PathComponent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routeAnalysisPathSchema: Schema<RouteAnalysisPath> = s.object<RouteAnalysisPath>(
  {
    completionStatus: s.optional(s.lazy(() => routeAnalysisCompletionSchema)),
    path: s.optional(s.array(s.lazy(() => pathComponentSchema))),
    _keysMap: {
      completionStatus: "CompletionStatus",
      path: "Path",
    },
  },
  { additionalProperties: s.json() },
);
