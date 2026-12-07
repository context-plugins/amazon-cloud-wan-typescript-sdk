import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The result of the analysis. If the status is NOT_CONNECTED, check the reason code. */
export const ResultCode = {
  Connected: "CONNECTED",
  NotConnected: "NOT_CONNECTED",
} as const;
export type ResultCode = (typeof ResultCode)[keyof typeof ResultCode] | (string & {});

export const resultCodeSchema: EnumSchema<ResultCode> = s.enumOf<ResultCode>(ResultCode);
