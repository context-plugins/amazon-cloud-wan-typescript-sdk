import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsLocation = {
  /**
   * The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone,
   * Wavelength Zone, or an Outpost.
   */
  zone?: string;
  /** The Amazon Resource Name (ARN) of the subnet that the device is located in. */
  subnetArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsLocationSchema: Schema<AwsLocation> = s.object<AwsLocation>(
  {
    zone: s.optional(s.string()),
    subnetArn: s.optional(s.string()),
    _keysMap: {
      zone: "Zone",
      subnetArn: "SubnetArn",
    },
  },
  { additionalProperties: s.json() },
);
