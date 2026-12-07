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
  associateConnectPeerResponseSchema,
  type AssociateConnectPeerResponse,
} from "../models/associate-connect-peer-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  disassociateConnectPeerResponseSchema,
  type DisassociateConnectPeerResponse,
} from "../models/disassociate-connect-peer-response.js";
import {
  getConnectPeerAssociationsResponseSchema,
  type GetConnectPeerAssociationsResponse,
} from "../models/get-connect-peer-associations-response.js";
import {
  globalNetworksConnectPeerAssociationsRequestSchema,
  type GlobalNetworksConnectPeerAssociationsRequest,
} from "../models/global-networks-connect-peer-associations-request.js";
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

export class ConnectPeerAssociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Connect Peer
   *
   * @remarks
   * Associates a core network Connect peer with a device and optionally, with a link. If you
   * specify a link, it must be associated with the specified device. You can only associate core
   * network Connect peers that have been created on a core network Connect attachment on a core
   * network.
   *
   * @returns Success
   *
   * @throws {@link ConnectPeerAssociations.AssociateConnectPeerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateConnectPeer(
    request: ConnectPeerAssociations.AssociateConnectPeerRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateConnectPeerResponse, ConnectPeerAssociations.AssociateConnectPeerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/connect-peer-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksConnectPeerAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateConnectPeerResponseSchema },
        errorFactory: ConnectPeerAssociations.AssociateConnectPeerError,
      },
      options,
    );
  }

  /**
   * Disassociate Connect Peer
   *
   * @remarks
   * Disassociates a core network Connect peer from a device and a link.
   *
   * @returns Success
   *
   * @throws {@link ConnectPeerAssociations.DisassociateConnectPeerError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateConnectPeer(
    request: ConnectPeerAssociations.DisassociateConnectPeerRequest,
    options?: RequestOptions,
  ): ApiPromise<DisassociateConnectPeerResponse, ConnectPeerAssociations.DisassociateConnectPeerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/connect-peer-associations/{ConnectPeerId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "ConnectPeerId", value: request.connectPeerId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: disassociateConnectPeerResponseSchema },
        errorFactory: ConnectPeerAssociations.DisassociateConnectPeerError,
      },
      options,
    );
  }

  /**
   * Get Connect Peer Associations
   *
   * @remarks
   * Returns information about a core network Connect peer associations.
   *
   * @returns Success
   *
   * @throws {@link ConnectPeerAssociations.GetConnectPeerAssociationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnectPeerAssociations(
    request: ConnectPeerAssociations.GetConnectPeerAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectPeerAssociationsResponse, ConnectPeerAssociations.GetConnectPeerAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/connect-peer-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "connectPeerIds", value: request.connectPeerIds, schema: s.optional(s.array(s.string())) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectPeerAssociationsResponseSchema },
        errorFactory: ConnectPeerAssociations.GetConnectPeerAssociationsError,
      },
      options,
    );
  }
}

export namespace ConnectPeerAssociations {
  export type AssociateConnectPeerRequest = {
    /** The ID of your global network. */
    globalNetworkId: string;
    body?: GlobalNetworksConnectPeerAssociationsRequest;
  };

  export class AssociateConnectPeerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateConnectPeerError> = [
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

  export type DisassociateConnectPeerRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of the Connect peer to disassociate from a device. */
    connectPeerId: string;
  };

  export class DisassociateConnectPeerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateConnectPeerError> = [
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

  export type GetConnectPeerAssociationsRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The IDs of the Connect peers. */
    connectPeerIds?: string[];
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetConnectPeerAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectPeerAssociationsError> = [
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
