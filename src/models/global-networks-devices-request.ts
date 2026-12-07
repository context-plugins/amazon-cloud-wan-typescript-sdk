import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsLocationSchema, type AwsLocation } from "./aws-location.js";
import { locationSchema, type Location } from "./location.js";
import { tagSchema, type Tag } from "./tag.js";

export type GlobalNetworksDevicesRequest = {
  awsLocation?: AwsLocation;
  /** A description of the device. Constraints: Maximum length of 256 characters. */
  description?: string;
  /** The type of the device. */
  type?: string;
  /** The vendor of the device. Constraints: Maximum length of 128 characters. */
  vendor?: string;
  /** The model of the device. Constraints: Maximum length of 128 characters. */
  model?: string;
  /** The serial number of the device. Constraints: Maximum length of 128 characters. */
  serialNumber?: string;
  location?: Location;
  /** The ID of the site. */
  siteId?: string;
  /** The tags to apply to the resource during creation. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalNetworksDevicesRequestSchema: Schema<GlobalNetworksDevicesRequest> =
  s.object<GlobalNetworksDevicesRequest>(
    {
      awsLocation: s.optional(s.lazy(() => awsLocationSchema)),
      description: s.optional(s.string()),
      type: s.optional(s.string()),
      vendor: s.optional(s.string()),
      model: s.optional(s.string()),
      serialNumber: s.optional(s.string()),
      location: s.optional(s.lazy(() => locationSchema)),
      siteId: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        awsLocation: "AWSLocation",
        description: "Description",
        type: "Type",
        vendor: "Vendor",
        model: "Model",
        serialNumber: "SerialNumber",
        location: "Location",
        siteId: "SiteId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
