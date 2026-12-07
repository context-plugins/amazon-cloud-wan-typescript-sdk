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
  createGlobalNetworkResponseSchema,
  type CreateGlobalNetworkResponse,
} from "../models/create-global-network-response.js";
import {
  deleteGlobalNetworkResponseSchema,
  type DeleteGlobalNetworkResponse,
} from "../models/delete-global-network-response.js";
import {
  describeGlobalNetworksResponseSchema,
  type DescribeGlobalNetworksResponse,
} from "../models/describe-global-networks-response.js";
import {
  globalNetworksRequestUpdateGlobalNetworkSchema,
  type GlobalNetworksRequestUpdateGlobalNetwork,
} from "../models/global-networks-request-update-global-network.js";
import {
  globalNetworksRequestSchema,
  type GlobalNetworksRequest,
} from "../models/global-networks-request.js";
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
import {
  updateGlobalNetworkResponseSchema,
  type UpdateGlobalNetworkResponse,
} from "../models/update-global-network-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class GlobalNetworks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Global Network
   *
   * @remarks
   * Creates a new, empty global network.
   *
   * @returns Success
   *
   * @throws {@link GlobalNetworks.CreateGlobalNetworkError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGlobalNetwork(
    request: GlobalNetworks.CreateGlobalNetworkRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateGlobalNetworkResponse, GlobalNetworks.CreateGlobalNetworkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/global-networks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGlobalNetworkResponseSchema },
        errorFactory: GlobalNetworks.CreateGlobalNetworkError,
      },
      options,
    );
  }

  /**
   * Delete Global Network
   *
   * @remarks
   * Deletes an existing global network. You must first delete all global network objects (devices,
   * links, and sites), deregister all transit gateways, and delete any core networks.
   *
   * @returns Success
   *
   * @throws {@link GlobalNetworks.DeleteGlobalNetworkError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGlobalNetwork(
    request: GlobalNetworks.DeleteGlobalNetworkRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteGlobalNetworkResponse, GlobalNetworks.DeleteGlobalNetworkError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteGlobalNetworkResponseSchema },
        errorFactory: GlobalNetworks.DeleteGlobalNetworkError,
      },
      options,
    );
  }

  /**
   * Describe Global Networks
   *
   * @remarks
   * Describes one or more global networks. By default, all global networks are described. To
   * describe the objects in your global network, you must use the appropriate Get* action. For
   * example, to list the transit gateways in your global network, use
   * GetTransitGatewayRegistrations.
   *
   * @returns Success
   *
   * @throws {@link GlobalNetworks.DescribeGlobalNetworksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGlobalNetworks(
    request: GlobalNetworks.DescribeGlobalNetworksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeGlobalNetworksResponse, GlobalNetworks.DescribeGlobalNetworksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/global-networks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "globalNetworkIds",
            value: request.globalNetworkIds,
            schema: s.optional(s.array(s.string())),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeGlobalNetworksResponseSchema },
        errorFactory: GlobalNetworks.DescribeGlobalNetworksError,
      },
      options,
    );
  }

  /**
   * Update Global Network
   *
   * @remarks
   * Updates an existing global network. To remove information for any of the parameters, specify an
   * empty string.
   *
   * @returns Success
   *
   * @throws {@link GlobalNetworks.UpdateGlobalNetworkError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGlobalNetwork(
    request: GlobalNetworks.UpdateGlobalNetworkRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateGlobalNetworkResponse, GlobalNetworks.UpdateGlobalNetworkError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksRequestUpdateGlobalNetworkSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGlobalNetworkResponseSchema },
        errorFactory: GlobalNetworks.UpdateGlobalNetworkError,
      },
      options,
    );
  }
}

export namespace GlobalNetworks {
  export type CreateGlobalNetworkRequest = {
    body?: GlobalNetworksRequest;
  };

  export class CreateGlobalNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGlobalNetworkError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteGlobalNetworkRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
  };

  export class DeleteGlobalNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGlobalNetworkError> = [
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

  export type DescribeGlobalNetworksRequest = {
    /** The IDs of one or more global networks. The maximum is 10. */
    globalNetworkIds?: string[];
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class DescribeGlobalNetworksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGlobalNetworksError> = [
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

  export type UpdateGlobalNetworkRequest = {
    /** The ID of your global network. */
    globalNetworkId: string;
    body?: GlobalNetworksRequestUpdateGlobalNetwork;
  };

  export class UpdateGlobalNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGlobalNetworkError> = [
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
