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
import { createLinkResponseSchema, type CreateLinkResponse } from "../models/create-link-response.js";
import { deleteLinkResponseSchema, type DeleteLinkResponse } from "../models/delete-link-response.js";
import { getLinksResponseSchema, type GetLinksResponse } from "../models/get-links-response.js";
import {
  globalNetworksLinksRequestUpdateLinkSchema,
  type GlobalNetworksLinksRequestUpdateLink,
} from "../models/global-networks-links-request-update-link.js";
import {
  globalNetworksLinksRequestSchema,
  type GlobalNetworksLinksRequest,
} from "../models/global-networks-links-request.js";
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
import { updateLinkResponseSchema, type UpdateLinkResponse } from "../models/update-link-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Links {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Link
   *
   * @remarks
   * Creates a new link for a specified site.
   *
   * @returns Success
   *
   * @throws {@link Links.CreateLinkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLink(
    request: Links.CreateLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateLinkResponse, Links.CreateLinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/links"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksLinksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLinkResponseSchema },
        errorFactory: Links.CreateLinkError,
      },
      options,
    );
  }

  /**
   * Delete Link
   *
   * @remarks
   * Deletes an existing link. You must first disassociate the link from any devices and customer
   * gateways.
   *
   * @returns Success
   *
   * @throws {@link Links.DeleteLinkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLink(
    request: Links.DeleteLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteLinkResponse, Links.DeleteLinkError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/links/{LinkId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "LinkId", value: request.linkId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteLinkResponseSchema },
        errorFactory: Links.DeleteLinkError,
      },
      options,
    );
  }

  /**
   * Get Links
   *
   * @remarks
   * Gets information about one or more links in a specified global network. If you specify the site
   * ID, you cannot specify the type or provider in the same request. You can specify the type and
   * provider in the same request.
   *
   * @returns Success
   *
   * @throws {@link Links.GetLinksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLinks(
    request: Links.GetLinksRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLinksResponse, Links.GetLinksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/links"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "linkIds", value: request.linkIds, schema: s.optional(s.array(s.string())) },
          { name: "siteId", value: request.siteId, schema: s.optional(s.string()) },
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "provider", value: request.provider, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLinksResponseSchema },
        errorFactory: Links.GetLinksError,
      },
      options,
    );
  }

  /**
   * Update Link
   *
   * @remarks
   * Updates the details for an existing link. To remove information for any of the parameters,
   * specify an empty string.
   *
   * @returns Success
   *
   * @throws {@link Links.UpdateLinkError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateLink(
    request: Links.UpdateLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateLinkResponse, Links.UpdateLinkError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/links/{LinkId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "LinkId", value: request.linkId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksLinksRequestUpdateLinkSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateLinkResponseSchema },
        errorFactory: Links.UpdateLinkError,
      },
      options,
    );
  }
}

export namespace Links {
  export type CreateLinkRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    body?: GlobalNetworksLinksRequest;
  };

  export class CreateLinkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLinkError> = [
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

  export type DeleteLinkRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of the link. */
    linkId: string;
  };

  export class DeleteLinkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLinkError> = [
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

  export type GetLinksRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** One or more link IDs. The maximum is 10. */
    linkIds?: string[];
    /** The ID of the site. */
    siteId?: string;
    /** The link type. */
    type?: string;
    /** The link provider. */
    provider?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetLinksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLinksError> = [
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

  export type UpdateLinkRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of the link. */
    linkId: string;
    body?: GlobalNetworksLinksRequestUpdateLink;
  };

  export class UpdateLinkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLinkError> = [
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
}
