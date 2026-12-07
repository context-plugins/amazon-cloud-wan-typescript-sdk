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
import {
  associateLinkResponseSchema,
  type AssociateLinkResponse,
} from "../models/associate-link-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  disassociateLinkResponseSchema,
  type DisassociateLinkResponse,
} from "../models/disassociate-link-response.js";
import {
  getLinkAssociationsResponseSchema,
  type GetLinkAssociationsResponse,
} from "../models/get-link-associations-response.js";
import {
  globalNetworksLinkAssociationsRequestSchema,
  type GlobalNetworksLinkAssociationsRequest,
} from "../models/global-networks-link-associations-request.js";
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
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class LinkAssociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Link
   *
   * @remarks
   * Associates a link to a device. A device can be associated to multiple links and a link can be
   * associated to multiple devices. The device and link must be in the same global network and the
   * same site.
   *
   * @returns Success
   *
   * @throws {@link LinkAssociations.AssociateLinkError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateLink(
    request: LinkAssociations.AssociateLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateLinkResponse, LinkAssociations.AssociateLinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/link-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksLinkAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateLinkResponseSchema },
        errorFactory: LinkAssociations.AssociateLinkError,
      },
      options,
    );
  }

  /**
   * Disassociate Link
   *
   * @remarks
   * Disassociates an existing device from a link. You must first disassociate any customer gateways
   * that are associated with the link.
   *
   * @returns Success
   *
   * @throws {@link LinkAssociations.DisassociateLinkError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateLink(
    request: LinkAssociations.DisassociateLinkRequest,
    options?: RequestOptions,
  ): ApiPromise<DisassociateLinkResponse, LinkAssociations.DisassociateLinkError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/link-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "deviceId", value: request.deviceId, schema: s.string() },
          { name: "linkId", value: request.linkId, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: disassociateLinkResponseSchema },
        errorFactory: LinkAssociations.DisassociateLinkError,
      },
      options,
    );
  }

  /**
   * Get Link Associations
   *
   * @remarks
   * Gets the link associations for a device or a link. Either the device ID or the link ID must be
   * specified.
   *
   * @returns Success
   *
   * @throws {@link LinkAssociations.GetLinkAssociationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLinkAssociations(
    request: LinkAssociations.GetLinkAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLinkAssociationsResponse, LinkAssociations.GetLinkAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/link-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "deviceId", value: request.deviceId, schema: s.optional(s.string()) },
          { name: "linkId", value: request.linkId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLinkAssociationsResponseSchema },
        errorFactory: LinkAssociations.GetLinkAssociationsError,
      },
      options,
    );
  }
}

export namespace LinkAssociations {
  export type AssociateLinkRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    body?: GlobalNetworksLinkAssociationsRequest;
  };

  export class AssociateLinkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateLinkError> = [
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

  export type DisassociateLinkRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of the device. */
    deviceId: string;
    /** The ID of the link. */
    linkId: string;
  };

  export class DisassociateLinkError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateLinkError> = [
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

  export type GetLinkAssociationsRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of the device. */
    deviceId?: string;
    /** The ID of the link. */
    linkId?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetLinkAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLinkAssociationsError> = [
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
}
