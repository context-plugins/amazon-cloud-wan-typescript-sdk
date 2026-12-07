import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the route analysis. */
export const StatusRouteAnalysis = {
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusRouteAnalysis =
  | (typeof StatusRouteAnalysis)[keyof typeof StatusRouteAnalysis]
  | (string & {});

export const statusRouteAnalysisSchema: EnumSchema<StatusRouteAnalysis> =
  s.enumOf<StatusRouteAnalysis>(StatusRouteAnalysis);
