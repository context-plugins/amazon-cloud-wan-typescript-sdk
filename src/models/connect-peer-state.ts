import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of a Connect peer. */
export const ConnectPeerState = {
  Creating: "CREATING",
  Failed: "FAILED",
  Available: "AVAILABLE",
  Deleting: "DELETING",
} as const;
export type ConnectPeerState = (typeof ConnectPeerState)[keyof typeof ConnectPeerState] | (string & {});

export const connectPeerStateSchema: EnumSchema<ConnectPeerState> =
  s.enumOf<ConnectPeerState>(ConnectPeerState);
