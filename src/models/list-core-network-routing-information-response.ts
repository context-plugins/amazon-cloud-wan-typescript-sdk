import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coreNetworkRoutingInformationSchema,
  type CoreNetworkRoutingInformation,
} from "./core-network-routing-information.js";

export type ListCoreNetworkRoutingInformationResponse = {
  /** The list of routing information for the core network. */
  coreNetworkRoutingInformation?: CoreNetworkRoutingInformation[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCoreNetworkRoutingInformationResponseSchema: Schema<ListCoreNetworkRoutingInformationResponse> =
  s.object<ListCoreNetworkRoutingInformationResponse>(
    {
      coreNetworkRoutingInformation: s.optional(s.array(s.lazy(() => coreNetworkRoutingInformationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        coreNetworkRoutingInformation: "CoreNetworkRoutingInformation",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
