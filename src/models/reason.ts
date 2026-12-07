import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the error. */
export const Reason = {
  UnknownOperation: "UnknownOperation",
  CannotParse: "CannotParse",
  FieldValidationFailed: "FieldValidationFailed",
  Other: "Other",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
