import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the association. */
export const LinkAssociationState = {
  Pending: "PENDING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type LinkAssociationState =
  | (typeof LinkAssociationState)[keyof typeof LinkAssociationState]
  | (string & {});

export const linkAssociationStateSchema: EnumSchema<LinkAssociationState> =
  s.enumOf<LinkAssociationState>(LinkAssociationState);
