import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsLocationSchema, type AwsLocation } from "./aws-location.js";
import { locationSchema, type Location } from "./location.js";
import {
  stateAwsNetworkManagerDevicesApiSchema,
  type StateAwsNetworkManagerDevicesApi,
} from "./state-aws-network-manager-devices-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type Device = {
  /** The ID of the device. */
  deviceId?: string;
  /** The Amazon Resource Name (ARN) of the device. */
  deviceArn?: string;
  /** The ID of the global network. */
  globalNetworkId?: string;
  awsLocation?: AwsLocation;
  /** The description of the device. */
  description?: string;
  /** The device type. */
  type?: string;
  /** The device vendor. */
  vendor?: string;
  /** The device model. */
  model?: string;
  /** The device serial number. */
  serialNumber?: string;
  location?: Location;
  /** The site ID. */
  siteId?: string;
  /** The date and time that the site was created. */
  createdAt?: Date;
  /** The device state. */
  state?: StateAwsNetworkManagerDevicesApi;
  /** The tags for the device. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceSchema: Schema<Device> = s.object<Device>(
  {
    deviceId: s.optional(s.string()),
    deviceArn: s.optional(s.string()),
    globalNetworkId: s.optional(s.string()),
    awsLocation: s.optional(s.lazy(() => awsLocationSchema)),
    description: s.optional(s.string()),
    type: s.optional(s.string()),
    vendor: s.optional(s.string()),
    model: s.optional(s.string()),
    serialNumber: s.optional(s.string()),
    location: s.optional(s.lazy(() => locationSchema)),
    siteId: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateAwsNetworkManagerDevicesApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      deviceId: "DeviceId",
      deviceArn: "DeviceArn",
      globalNetworkId: "GlobalNetworkId",
      awsLocation: "AWSLocation",
      description: "Description",
      type: "Type",
      vendor: "Vendor",
      model: "Model",
      serialNumber: "SerialNumber",
      location: "Location",
      siteId: "SiteId",
      createdAt: "CreatedAt",
      state: "State",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
