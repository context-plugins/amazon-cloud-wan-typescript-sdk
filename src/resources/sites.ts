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
import { createSiteResponseSchema, type CreateSiteResponse } from "../models/create-site-response.js";
import { deleteSiteResponseSchema, type DeleteSiteResponse } from "../models/delete-site-response.js";
import { getSitesResponseSchema, type GetSitesResponse } from "../models/get-sites-response.js";
import {
  globalNetworksSitesRequestUpdateSiteSchema,
  type GlobalNetworksSitesRequestUpdateSite,
} from "../models/global-networks-sites-request-update-site.js";
import {
  globalNetworksSitesRequestSchema,
  type GlobalNetworksSitesRequest,
} from "../models/global-networks-sites-request.js";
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
import { updateSiteResponseSchema, type UpdateSiteResponse } from "../models/update-site-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Sites {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Site
   *
   * @remarks
   * Creates a new site in a global network.
   *
   * @returns Success
   *
   * @throws {@link Sites.CreateSiteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSite(
    request: Sites.CreateSiteRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSiteResponse, Sites.CreateSiteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/sites"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksSitesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSiteResponseSchema },
        errorFactory: Sites.CreateSiteError,
      },
      options,
    );
  }

  /**
   * Delete Site
   *
   * @remarks
   * Deletes an existing site. The site cannot be associated with any device or link.
   *
   * @returns Success
   *
   * @throws {@link Sites.DeleteSiteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSite(
    request: Sites.DeleteSiteRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteSiteResponse, Sites.DeleteSiteError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/sites/{SiteId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "SiteId", value: request.siteId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteSiteResponseSchema },
        errorFactory: Sites.DeleteSiteError,
      },
      options,
    );
  }

  /**
   * Get Sites
   *
   * @remarks
   * Gets information about one or more of your sites in a global network.
   *
   * @returns Success
   *
   * @throws {@link Sites.GetSitesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSites(
    request: Sites.GetSitesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSitesResponse, Sites.GetSitesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/sites"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "siteIds", value: request.siteIds, schema: s.optional(s.array(s.string())) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSitesResponseSchema },
        errorFactory: Sites.GetSitesError,
      },
      options,
    );
  }

  /**
   * Update Site
   *
   * @remarks
   * Updates the information for an existing site. To remove information for any of the parameters,
   * specify an empty string.
   *
   * @returns Success
   *
   * @throws {@link Sites.UpdateSiteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSite(
    request: Sites.UpdateSiteRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSiteResponse, Sites.UpdateSiteError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/sites/{SiteId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "SiteId", value: request.siteId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksSitesRequestUpdateSiteSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSiteResponseSchema },
        errorFactory: Sites.UpdateSiteError,
      },
      options,
    );
  }
}

export namespace Sites {
  export type CreateSiteRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    body?: GlobalNetworksSitesRequest;
  };

  export class CreateSiteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSiteError> = [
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

  export type DeleteSiteRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of the site. */
    siteId: string;
  };

  export class DeleteSiteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSiteError> = [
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

  export type GetSitesRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** One or more site IDs. The maximum is 10. */
    siteIds?: string[];
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetSitesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSitesError> = [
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

  export type UpdateSiteRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of your site. */
    siteId: string;
    body?: GlobalNetworksSitesRequestUpdateSite;
  };

  export class UpdateSiteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSiteError> = [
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
