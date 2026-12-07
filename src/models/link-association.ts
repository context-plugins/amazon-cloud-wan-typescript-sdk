import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkAssociationStateSchema, type LinkAssociationState } from "./link-association-state.js";

export type LinkAssociation = {
  /** The ID of the global network. */
  globalNetworkId?: string;
  /** The device ID for the link association. */
  deviceId?: string;
  /** The ID of the link. */
  linkId?: string;
  /** The state of the association. */
  linkAssociationState?: LinkAssociationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkAssociationSchema: Schema<LinkAssociation> = s.object<LinkAssociation>(
  {
    globalNetworkId: s.optional(s.string()),
    deviceId: s.optional(s.string()),
    linkId: s.optional(s.string()),
    linkAssociationState: s.optional(s.lazy(() => linkAssociationStateSchema)),
    _keysMap: {
      globalNetworkId: "GlobalNetworkId",
      deviceId: "DeviceId",
      linkId: "LinkId",
      linkAssociationState: "LinkAssociationState",
    },
  },
  { additionalProperties: s.json() },
);
