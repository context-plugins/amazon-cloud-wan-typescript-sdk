import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createDeviceResponseSchema, type CreateDeviceResponse } from "../models/create-device-response.js";
import { deleteDeviceResponseSchema, type DeleteDeviceResponse } from "../models/delete-device-response.js";
import { getDevicesResponseSchema, type GetDevicesResponse } from "../models/get-devices-response.js";
import {
  globalNetworksDevicesRequestUpdateDeviceSchema,
  type GlobalNetworksDevicesRequestUpdateDevice,
} from "../models/global-networks-devices-request-update-device.js";
import {
  globalNetworksDevicesRequestSchema,
  type GlobalNetworksDevicesRequest,
} from "../models/global-networks-devices-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateDeviceResponseSchema, type UpdateDeviceResponse } from "../models/update-device-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Devices {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Device
   *
   * @remarks
   * Creates a new device in a global network. If you specify both a site ID and a location, the
   * location of the site is used for visualization in the Network Manager console.
   *
   * @returns Success
   *
   * @throws {@link Devices.CreateDeviceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDevice(
    request: Devices.CreateDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDeviceResponse, Devices.CreateDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/devices"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksDevicesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDeviceResponseSchema },
        errorFactory: Devices.CreateDeviceError,
      },
      options,
    );
  }

  /**
   * Delete Device
   *
   * @remarks
   * Deletes an existing device. You must first disassociate the device from any links and customer
   * gateways.
   *
   * @returns Success
   *
   * @throws {@link Devices.DeleteDeviceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDevice(
    request: Devices.DeleteDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDeviceResponse, Devices.DeleteDeviceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/devices/{DeviceId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "DeviceId", value: request.deviceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDeviceResponseSchema },
        errorFactory: Devices.DeleteDeviceError,
      },
      options,
    );
  }

  /**
   * Get Devices
   *
   * @remarks
   * Gets information about one or more of your devices in a global network.
   *
   * @returns Success
   *
   * @throws {@link Devices.GetDevicesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDevices(
    request: Devices.GetDevicesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDevicesResponse, Devices.GetDevicesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/devices"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "deviceIds", value: request.deviceIds, schema: s.optional(s.array(s.string())) },
          { name: "siteId", value: request.siteId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDevicesResponseSchema },
        errorFactory: Devices.GetDevicesError,
      },
      options,
    );
  }

  /**
   * Update Device
   *
   * @remarks
   * Updates the details for an existing device. To remove information for any of the parameters,
   * specify an empty string.
   *
   * @returns Success
   *
   * @throws {@link Devices.UpdateDeviceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDevice(
    request: Devices.UpdateDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDeviceResponse, Devices.UpdateDeviceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/devices/{DeviceId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "DeviceId", value: request.deviceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksDevicesRequestUpdateDeviceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDeviceResponseSchema },
        errorFactory: Devices.UpdateDeviceError,
      },
      options,
    );
  }
}

export namespace Devices {
  export type CreateDeviceRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    body?: GlobalNetworksDevicesRequest;
  };

  export class CreateDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeviceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteDeviceRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of the device. */
    deviceId: string;
  };

  export class DeleteDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeviceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetDevicesRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** One or more device IDs. The maximum is 10. */
    deviceIds?: string[];
    /** The ID of the site. */
    siteId?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetDevicesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDevicesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateDeviceRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of the device. */
    deviceId: string;
    body?: GlobalNetworksDevicesRequestUpdateDevice;
  };

  export class UpdateDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDeviceError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
