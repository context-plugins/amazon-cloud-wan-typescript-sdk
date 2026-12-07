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
  associateCustomerGatewayResponseSchema,
  type AssociateCustomerGatewayResponse,
} from "../models/associate-customer-gateway-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  disassociateCustomerGatewayResponseSchema,
  type DisassociateCustomerGatewayResponse,
} from "../models/disassociate-customer-gateway-response.js";
import {
  getCustomerGatewayAssociationsResponseSchema,
  type GetCustomerGatewayAssociationsResponse,
} from "../models/get-customer-gateway-associations-response.js";
import {
  globalNetworksCustomerGatewayAssociationsRequestSchema,
  type GlobalNetworksCustomerGatewayAssociationsRequest,
} from "../models/global-networks-customer-gateway-associations-request.js";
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

export class CustomerGatewayAssociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Customer Gateway
   *
   * @remarks
   * Associates a customer gateway with a device and optionally, with a link. If you specify a link,
   * it must be associated with the specified device. You can only associate customer gateways that
   * are connected to a VPN attachment on a transit gateway or core network registered in your
   * global network. When you register a transit gateway or core network, customer gateways that are
   * connected to the transit gateway are automatically included in the global network. To list
   * customer gateways that are connected to a transit gateway, use the DescribeVpnConnections EC2
   * API and filter by transit-gateway-id. You cannot associate a customer gateway with more than
   * one device and link.
   *
   * @returns Success
   *
   * @throws {@link CustomerGatewayAssociations.AssociateCustomerGatewayError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateCustomerGateway(
    request: CustomerGatewayAssociations.AssociateCustomerGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateCustomerGatewayResponse, CustomerGatewayAssociations.AssociateCustomerGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/customer-gateway-associations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksCustomerGatewayAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateCustomerGatewayResponseSchema },
        errorFactory: CustomerGatewayAssociations.AssociateCustomerGatewayError,
      },
      options,
    );
  }

  /**
   * Disassociate Customer Gateway
   *
   * @remarks
   * Disassociates a customer gateway from a device and a link.
   *
   * @returns Success
   *
   * @throws {@link CustomerGatewayAssociations.DisassociateCustomerGatewayError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateCustomerGateway(
    request: CustomerGatewayAssociations.DisassociateCustomerGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DisassociateCustomerGatewayResponse,
    CustomerGatewayAssociations.DisassociateCustomerGatewayError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/customer-gateway-associations/{CustomerGatewayArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "CustomerGatewayArn", value: request.customerGatewayArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: disassociateCustomerGatewayResponseSchema },
        errorFactory: CustomerGatewayAssociations.DisassociateCustomerGatewayError,
      },
      options,
    );
  }

  /**
   * Get Customer Gateway Associations
   *
   * @remarks
   * Gets the association information for customer gateways that are associated with devices and
   * links in your global network.
   *
   * @returns Success
   *
   * @throws {@link CustomerGatewayAssociations.GetCustomerGatewayAssociationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCustomerGatewayAssociations(
    request: CustomerGatewayAssociations.GetCustomerGatewayAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetCustomerGatewayAssociationsResponse,
    CustomerGatewayAssociations.GetCustomerGatewayAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/customer-gateway-associations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          {
            name: "customerGatewayArns",
            value: request.customerGatewayArns,
            schema: s.optional(s.array(s.string())),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCustomerGatewayAssociationsResponseSchema },
        errorFactory: CustomerGatewayAssociations.GetCustomerGatewayAssociationsError,
      },
      options,
    );
  }
}

export namespace CustomerGatewayAssociations {
  export type AssociateCustomerGatewayRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    body?: GlobalNetworksCustomerGatewayAssociationsRequest;
  };

  export class AssociateCustomerGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateCustomerGatewayError> = [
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

  export type DisassociateCustomerGatewayRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The Amazon Resource Name (ARN) of the customer gateway. */
    customerGatewayArn: string;
  };

  export class DisassociateCustomerGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateCustomerGatewayError> = [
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

  export type GetCustomerGatewayAssociationsRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** One or more customer gateway Amazon Resource Names (ARNs). The maximum is 10. */
    customerGatewayArns?: string[];
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetCustomerGatewayAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomerGatewayAssociationsError> = [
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
