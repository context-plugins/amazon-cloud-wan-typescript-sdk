import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coreNetworkChangeSchema, type CoreNetworkChange } from "./core-network-change.js";

export type GetCoreNetworkChangeSetResponse = {
  /** Describes a core network changes. */
  coreNetworkChanges?: CoreNetworkChange[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCoreNetworkChangeSetResponseSchema: Schema<GetCoreNetworkChangeSetResponse> =
  s.object<GetCoreNetworkChangeSetResponse>(
    {
      coreNetworkChanges: s.optional(s.array(s.lazy(() => coreNetworkChangeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkChanges: "CoreNetworkChanges",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
