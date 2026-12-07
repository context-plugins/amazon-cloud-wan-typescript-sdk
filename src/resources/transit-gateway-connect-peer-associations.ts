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
  associateTransitGatewayConnectPeerResponseSchema,
  type AssociateTransitGatewayConnectPeerResponse,
} from "../models/associate-transit-gateway-connect-peer-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  disassociateTransitGatewayConnectPeerResponseSchema,
  type DisassociateTransitGatewayConnectPeerResponse,
} from "../models/disassociate-transit-gateway-connect-peer-response.js";
import {
  getTransitGatewayConnectPeerAssociationsResponseSchema,
  type GetTransitGatewayConnectPeerAssociationsResponse,
} from "../models/get-transit-gateway-connect-peer-associations-response.js";
import {
  globalNetworksTransitGatewayConnectPeerAssociationsRequestSchema,
  type GlobalNetworksTransitGatewayConnectPeerAssociationsRequest,
} from "../models/global-networks-transit-gateway-connect-peer-associations-request.js";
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

export class TransitGatewayConnectPeerAssociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Transit Gateway Connect Peer
   *
   * @remarks
   * Associates a transit gateway Connect peer with a device, and optionally, with a link. If you
   * specify a link, it must be associated with the specified device. You can only associate transit
   * gateway Connect peers that have been created on a transit gateway that's registered in your
   * global network. You cannot associate a transit gateway Connect peer with more than one device
   * and link.
   *
   * @returns Success
   *
   * @throws {@link TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateTransitGatewayConnectPeer(
    request: TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerRequest,
    options?: RequestOptions,
  ): ApiPromise<
    AssociateTransitGatewayConnectPeerResponse,
    TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/transit-gateway-connect-peer-associations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksTransitGatewayConnectPeerAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateTransitGatewayConnectPeerResponseSchema },
        errorFactory: TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerError,
      },
      options,
    );
  }

  /**
   * Disassociate Transit Gateway Connect Peer
   *
   * @remarks
   * Disassociates a transit gateway Connect peer from a device and link.
   *
   * @returns Success
   *
   * @throws {@link
   * TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateTransitGatewayConnectPeer(
    request: TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DisassociateTransitGatewayConnectPeerResponse,
    TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/transit-gateway-connect-peer-associations/{TransitGatewayConnectPeerArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          {
            name: "TransitGatewayConnectPeerArn",
            value: request.transitGatewayConnectPeerArn,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: disassociateTransitGatewayConnectPeerResponseSchema },
        errorFactory: TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerError,
      },
      options,
    );
  }

  /**
   * Get Transit Gateway Connect Peer Associations
   *
   * @remarks
   * Gets information about one or more of your transit gateway Connect peer associations in a
   * global network.
   *
   * @returns Success
   *
   * @throws {@link
   * TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayConnectPeerAssociations(
    request: TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetTransitGatewayConnectPeerAssociationsResponse,
    TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/transit-gateway-connect-peer-associations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          {
            name: "transitGatewayConnectPeerArns",
            value: request.transitGatewayConnectPeerArns,
            schema: s.optional(s.array(s.string())),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTransitGatewayConnectPeerAssociationsResponseSchema },
        errorFactory: TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsError,
      },
      options,
    );
  }
}

export namespace TransitGatewayConnectPeerAssociations {
  export type AssociateTransitGatewayConnectPeerRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    body?: GlobalNetworksTransitGatewayConnectPeerAssociationsRequest;
  };

  export class AssociateTransitGatewayConnectPeerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateTransitGatewayConnectPeerError> = [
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

  export type DisassociateTransitGatewayConnectPeerRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The Amazon Resource Name (ARN) of the transit gateway Connect peer. */
    transitGatewayConnectPeerArn: string;
  };

  export class DisassociateTransitGatewayConnectPeerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateTransitGatewayConnectPeerError> = [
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

  export type GetTransitGatewayConnectPeerAssociationsRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** One or more transit gateway Connect peer Amazon Resource Names (ARNs). */
    transitGatewayConnectPeerArns?: string[];
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetTransitGatewayConnectPeerAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTransitGatewayConnectPeerAssociationsError> = [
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
