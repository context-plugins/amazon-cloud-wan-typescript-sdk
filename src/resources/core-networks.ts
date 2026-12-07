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
  coreNetworkPolicyExceptionSchema,
  type CoreNetworkPolicyException,
} from "../models/core-network-policy-exception.js";
import {
  coreNetworksRequestUpdateCoreNetworkSchema,
  type CoreNetworksRequestUpdateCoreNetwork,
} from "../models/core-networks-request-update-core-network.js";
import { coreNetworksRequestSchema, type CoreNetworksRequest } from "../models/core-networks-request.js";
import {
  createCoreNetworkResponseSchema,
  type CreateCoreNetworkResponse,
} from "../models/create-core-network-response.js";
import {
  deleteCoreNetworkPrefixListAssociationResponseSchema,
  type DeleteCoreNetworkPrefixListAssociationResponse,
} from "../models/delete-core-network-prefix-list-association-response.js";
import {
  deleteCoreNetworkResponseSchema,
  type DeleteCoreNetworkResponse,
} from "../models/delete-core-network-response.js";
import {
  getCoreNetworkResponseSchema,
  type GetCoreNetworkResponse,
} from "../models/get-core-network-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCoreNetworksResponseSchema,
  type ListCoreNetworksResponse,
} from "../models/list-core-networks-response.js";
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
  updateCoreNetworkResponseSchema,
  type UpdateCoreNetworkResponse,
} from "../models/update-core-network-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class CoreNetworks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Core Network
   *
   * @remarks
   * Creates a core network as part of your global network, and optionally, with a core network
   * policy.
   *
   * @returns Success
   *
   * @throws {@link CoreNetworks.CreateCoreNetworkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCoreNetwork(
    request: CoreNetworks.CreateCoreNetworkRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCoreNetworkResponse, CoreNetworks.CreateCoreNetworkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/core-networks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => coreNetworksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCoreNetworkResponseSchema },
        errorFactory: CoreNetworks.CreateCoreNetworkError,
      },
      options,
    );
  }

  /**
   * Delete Core Network
   *
   * @remarks
   * Deletes a core network along with all core network policies. This can only be done if there are
   * no attachments on a core network.
   *
   * @returns Success
   *
   * @throws {@link CoreNetworks.DeleteCoreNetworkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCoreNetwork(
    request: CoreNetworks.DeleteCoreNetworkRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteCoreNetworkResponse, CoreNetworks.DeleteCoreNetworkError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/core-networks/{CoreNetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteCoreNetworkResponseSchema },
        errorFactory: CoreNetworks.DeleteCoreNetworkError,
      },
      options,
    );
  }

  /**
   * Delete Core Network Prefix List Association
   *
   * @remarks
   * Deletes an association between a core network and a prefix list.
   *
   * @returns Success
   *
   * @throws {@link CoreNetworks.DeleteCoreNetworkPrefixListAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCoreNetworkPrefixListAssociation(
    request: CoreNetworks.DeleteCoreNetworkPrefixListAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteCoreNetworkPrefixListAssociationResponse,
    CoreNetworks.DeleteCoreNetworkPrefixListAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prefix-list/{PrefixListArn}/core-network/{CoreNetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() },
          { name: "PrefixListArn", value: request.prefixListArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteCoreNetworkPrefixListAssociationResponseSchema },
        errorFactory: CoreNetworks.DeleteCoreNetworkPrefixListAssociationError,
      },
      options,
    );
  }

  /**
   * Get Core Network
   *
   * @remarks
   * Returns information about the LIVE policy for a core network.
   *
   * @returns Success
   *
   * @throws {@link CoreNetworks.GetCoreNetworkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCoreNetwork(
    request: CoreNetworks.GetCoreNetworkRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCoreNetworkResponse, CoreNetworks.GetCoreNetworkError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/core-networks/{CoreNetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCoreNetworkResponseSchema },
        errorFactory: CoreNetworks.GetCoreNetworkError,
      },
      options,
    );
  }

  /**
   * List Core Networks
   *
   * @remarks
   * Returns a list of owned and shared core networks.
   *
   * @returns Success
   *
   * @throws {@link CoreNetworks.ListCoreNetworksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCoreNetworks(
    request: CoreNetworks.ListCoreNetworksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCoreNetworksResponse, CoreNetworks.ListCoreNetworksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/core-networks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCoreNetworksResponseSchema },
        errorFactory: CoreNetworks.ListCoreNetworksError,
      },
      options,
    );
  }

  /**
   * Update Core Network
   *
   * @remarks
   * Updates the description of a core network.
   *
   * @returns Success
   *
   * @throws {@link CoreNetworks.UpdateCoreNetworkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCoreNetwork(
    request: CoreNetworks.UpdateCoreNetworkRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateCoreNetworkResponse, CoreNetworks.UpdateCoreNetworkError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/core-networks/{CoreNetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => coreNetworksRequestUpdateCoreNetworkSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCoreNetworkResponseSchema },
        errorFactory: CoreNetworks.UpdateCoreNetworkError,
      },
      options,
    );
  }
}

export namespace CoreNetworks {
  export type CreateCoreNetworkRequest = {
    body?: CoreNetworksRequest;
  };

  export class CreateCoreNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"coreNetworkPolicyException", CoreNetworkPolicyException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCoreNetworkError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 400,
        kind: "coreNetworkPolicyException",
        decode: { kind: "json", schema: coreNetworkPolicyExceptionSchema },
      },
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
    ];
  }

  export type DeleteCoreNetworkRequest = {
    /** The network ID of the deleted core network. */
    coreNetworkId: string;
  };

  export class DeleteCoreNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCoreNetworkError> = [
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

  export type DeleteCoreNetworkPrefixListAssociationRequest = {
    /** The ID of the core network from which to delete the prefix list association. */
    coreNetworkId: string;
    /** The ARN of the prefix list to disassociate from the core network. */
    prefixListArn: string;
  };

  export class DeleteCoreNetworkPrefixListAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCoreNetworkPrefixListAssociationError> = [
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

  export type GetCoreNetworkRequest = {
    /** The ID of a core network. */
    coreNetworkId: string;
  };

  export class GetCoreNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCoreNetworkError> = [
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

  export type ListCoreNetworksRequest = {
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListCoreNetworksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCoreNetworksError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateCoreNetworkRequest = {
    /** The ID of a core network. */
    coreNetworkId: string;
    body?: CoreNetworksRequestUpdateCoreNetwork;
  };

  export class UpdateCoreNetworkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCoreNetworkError> = [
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
