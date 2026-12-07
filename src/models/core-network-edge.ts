import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoreNetworkEdge = {
  /** The Region where a core network edge is located. */
  edgeLocation?: string;
  /** The ASN of a core network edge. */
  asn?: number;
  /** The inside IP addresses used for core network edges. */
  insideCidrBlocks?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coreNetworkEdgeSchema: Schema<CoreNetworkEdge> = s.object<CoreNetworkEdge>(
  {
    edgeLocation: s.optional(s.string()),
    asn: s.optional(s.int()),
    insideCidrBlocks: s.optional(s.array(s.string())),
    _keysMap: {
      edgeLocation: "EdgeLocation",
      asn: "Asn",
      insideCidrBlocks: "InsideCidrBlocks",
    },
  },
  { additionalProperties: s.json() },
);
