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
import { connectPeersRequestSchema, type ConnectPeersRequest } from "../models/connect-peers-request.js";
import {
  createConnectPeerResponseSchema,
  type CreateConnectPeerResponse,
} from "../models/create-connect-peer-response.js";
import {
  deleteConnectPeerResponseSchema,
  type DeleteConnectPeerResponse,
} from "../models/delete-connect-peer-response.js";
import {
  getConnectPeerResponseSchema,
  type GetConnectPeerResponse,
} from "../models/get-connect-peer-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listConnectPeersResponseSchema,
  type ListConnectPeersResponse,
} from "../models/list-connect-peers-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ConnectPeers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Connect Peer
   *
   * @remarks
   * Creates a core network Connect peer for a specified core network connect attachment between a
   * core network and an appliance. The peer address and transit gateway address must be the same IP
   * address family (IPv4 or IPv6).
   *
   * @returns Success
   *
   * @throws {@link ConnectPeers.CreateConnectPeerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConnectPeer(
    request: ConnectPeers.CreateConnectPeerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateConnectPeerResponse, ConnectPeers.CreateConnectPeerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/connect-peers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => connectPeersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConnectPeerResponseSchema },
        errorFactory: ConnectPeers.CreateConnectPeerError,
      },
      options,
    );
  }

  /**
   * Delete Connect Peer
   *
   * @remarks
   * Deletes a Connect peer.
   *
   * @returns Success
   *
   * @throws {@link ConnectPeers.DeleteConnectPeerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnectPeer(
    request: ConnectPeers.DeleteConnectPeerRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteConnectPeerResponse, ConnectPeers.DeleteConnectPeerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/connect-peers/{ConnectPeerId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectPeerId", value: request.connectPeerId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteConnectPeerResponseSchema },
        errorFactory: ConnectPeers.DeleteConnectPeerError,
      },
      options,
    );
  }

  /**
   * Get Connect Peer
   *
   * @remarks
   * Returns information about a core network Connect peer.
   *
   * @returns Success
   *
   * @throws {@link ConnectPeers.GetConnectPeerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnectPeer(
    request: ConnectPeers.GetConnectPeerRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectPeerResponse, ConnectPeers.GetConnectPeerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/connect-peers/{ConnectPeerId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectPeerId", value: request.connectPeerId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectPeerResponseSchema },
        errorFactory: ConnectPeers.GetConnectPeerError,
      },
      options,
    );
  }

  /**
   * List Connect Peers
   *
   * @remarks
   * Returns a list of core network Connect peers.
   *
   * @returns Success
   *
   * @throws {@link ConnectPeers.ListConnectPeersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConnectPeers(
    request: ConnectPeers.ListConnectPeersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListConnectPeersResponse, ConnectPeers.ListConnectPeersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/connect-peers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "coreNetworkId", value: request.coreNetworkId, schema: s.optional(s.string()) },
          { name: "connectAttachmentId", value: request.connectAttachmentId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listConnectPeersResponseSchema },
        errorFactory: ConnectPeers.ListConnectPeersError,
      },
      options,
    );
  }
}

export namespace ConnectPeers {
  export type CreateConnectPeerRequest = {
    body?: ConnectPeersRequest;
  };

  export class CreateConnectPeerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConnectPeerError> = [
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

  export type DeleteConnectPeerRequest = {
    /** The ID of the deleted Connect peer. */
    connectPeerId: string;
  };

  export class DeleteConnectPeerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectPeerError> = [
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

  export type GetConnectPeerRequest = {
    /** The ID of the Connect peer. */
    connectPeerId: string;
  };

  export class GetConnectPeerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectPeerError> = [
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

  export type ListConnectPeersRequest = {
    /** The ID of a core network. */
    coreNetworkId?: string;
    /** The ID of the attachment. */
    connectAttachmentId?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListConnectPeersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectPeersError> = [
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
}
