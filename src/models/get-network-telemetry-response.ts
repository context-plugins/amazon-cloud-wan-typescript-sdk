import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkTelemetrySchema, type NetworkTelemetry } from "./network-telemetry.js";

export type GetNetworkTelemetryResponse = {
  /** The network telemetry. */
  networkTelemetry?: NetworkTelemetry[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkTelemetryResponseSchema: Schema<GetNetworkTelemetryResponse> =
  s.object<GetNetworkTelemetryResponse>(
    {
      networkTelemetry: s.optional(s.array(s.lazy(() => networkTelemetrySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkTelemetry: "NetworkTelemetry",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
