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
import {
  deregisterTransitGatewayResponseSchema,
  type DeregisterTransitGatewayResponse,
} from "../models/deregister-transit-gateway-response.js";
import {
  getTransitGatewayRegistrationsResponseSchema,
  type GetTransitGatewayRegistrationsResponse,
} from "../models/get-transit-gateway-registrations-response.js";
import {
  globalNetworksTransitGatewayRegistrationsRequestSchema,
  type GlobalNetworksTransitGatewayRegistrationsRequest,
} from "../models/global-networks-transit-gateway-registrations-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  registerTransitGatewayResponseSchema,
  type RegisterTransitGatewayResponse,
} from "../models/register-transit-gateway-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class TransitGatewayRegistrations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Transit Gateway
   *
   * @remarks
   * Deregisters a transit gateway from your global network. This action does not delete your
   * transit gateway, or modify any of its attachments. This action removes any customer gateway
   * associations.
   *
   * @returns Success
   *
   * @throws {@link TransitGatewayRegistrations.DeregisterTransitGatewayError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterTransitGateway(
    request: TransitGatewayRegistrations.DeregisterTransitGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<DeregisterTransitGatewayResponse, TransitGatewayRegistrations.DeregisterTransitGatewayError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/transit-gateway-registrations/{TransitGatewayArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "TransitGatewayArn", value: request.transitGatewayArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deregisterTransitGatewayResponseSchema },
        errorFactory: TransitGatewayRegistrations.DeregisterTransitGatewayError,
      },
      options,
    );
  }

  /**
   * Get Transit Gateway Registrations
   *
   * @remarks
   * Gets information about the transit gateway registrations in a specified global network.
   *
   * @returns Success
   *
   * @throws {@link TransitGatewayRegistrations.GetTransitGatewayRegistrationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayRegistrations(
    request: TransitGatewayRegistrations.GetTransitGatewayRegistrationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetTransitGatewayRegistrationsResponse,
    TransitGatewayRegistrations.GetTransitGatewayRegistrationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/transit-gateway-registrations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          {
            name: "transitGatewayArns",
            value: request.transitGatewayArns,
            schema: s.optional(s.array(s.string())),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTransitGatewayRegistrationsResponseSchema },
        errorFactory: TransitGatewayRegistrations.GetTransitGatewayRegistrationsError,
      },
      options,
    );
  }

  /**
   * Register Transit Gateway
   *
   * @remarks
   * Registers a transit gateway in your global network. Not all Regions support transit gateways
   * for global networks. For a list of the supported Regions, see Region Availability in the Amazon
   * Web Services Transit Gateways for Global Networks User Guide. The transit gateway can be in any
   * of the supported Amazon Web Services Regions, but it must be owned by the same Amazon Web
   * Services account that owns the global network. You cannot register a transit gateway in more
   * than one global network.
   *
   * @returns Success
   *
   * @throws {@link TransitGatewayRegistrations.RegisterTransitGatewayError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerTransitGateway(
    request: TransitGatewayRegistrations.RegisterTransitGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<RegisterTransitGatewayResponse, TransitGatewayRegistrations.RegisterTransitGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/transit-gateway-registrations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksTransitGatewayRegistrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerTransitGatewayResponseSchema },
        errorFactory: TransitGatewayRegistrations.RegisterTransitGatewayError,
      },
      options,
    );
  }
}

export namespace TransitGatewayRegistrations {
  export type DeregisterTransitGatewayRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The Amazon Resource Name (ARN) of the transit gateway. */
    transitGatewayArn: string;
  };

  export class DeregisterTransitGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterTransitGatewayError> = [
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

  export type GetTransitGatewayRegistrationsRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The Amazon Resource Names (ARNs) of one or more transit gateways. The maximum is 10. */
    transitGatewayArns?: string[];
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetTransitGatewayRegistrationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTransitGatewayRegistrationsError> = [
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

  export type RegisterTransitGatewayRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    body?: GlobalNetworksTransitGatewayRegistrationsRequest;
  };

  export class RegisterTransitGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterTransitGatewayError> = [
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
