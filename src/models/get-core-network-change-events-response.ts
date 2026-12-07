import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreNetworkChangeEventSchema, type CoreNetworkChangeEvent } from "./core-network-change-event.js";

export type GetCoreNetworkChangeEventsResponse = {
  /** The response to GetCoreNetworkChangeEventsRequest. */
  coreNetworkChangeEvents?: CoreNetworkChangeEvent[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCoreNetworkChangeEventsResponseSchema: Schema<GetCoreNetworkChangeEventsResponse> =
  s.object<GetCoreNetworkChangeEventsResponse>(
    {
      coreNetworkChangeEvents: s.optional(s.array(s.lazy(() => coreNetworkChangeEventSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkChangeEvents: "CoreNetworkChangeEvents",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
