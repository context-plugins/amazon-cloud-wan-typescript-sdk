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
  getResourcePolicyResponseSchema,
  type GetResourcePolicyResponse,
} from "../models/get-resource-policy-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourcePolicyRequestSchema,
  type ResourcePolicyRequest,
} from "../models/resource-policy-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ResourcePolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Deletes a resource policy for the specified resource. This revokes the access of the principals
   * specified in the resource policy.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.DeleteResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteResourcePolicy(
    request: ResourcePolicy.DeleteResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ResourcePolicy.DeleteResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/resource-policy/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ResourcePolicy.DeleteResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Returns information about a resource policy.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.GetResourcePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourcePolicy(
    request: ResourcePolicy.GetResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourcePolicyResponse, ResourcePolicy.GetResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/resource-policy/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourcePolicyResponseSchema },
        errorFactory: ResourcePolicy.GetResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Creates or updates a resource policy.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.PutResourcePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putResourcePolicy(
    request: ResourcePolicy.PutResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ResourcePolicy.PutResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/resource-policy/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resourcePolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ResourcePolicy.PutResourcePolicyError,
      },
      options,
    );
  }
}

export namespace ResourcePolicy {
  export type DeleteResourcePolicyRequest = {
    /** The ARN of the policy to delete. */
    resourceArn: string;
  };

  export class DeleteResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetResourcePolicyRequest = {
    /** The ARN of the resource. */
    resourceArn: string;
  };

  export class GetResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicyError> = [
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

  export type PutResourcePolicyRequest = {
    /** The ARN of the resource policy. */
    resourceArn: string;
    body?: ResourcePolicyRequest;
  };

  export class PutResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyError> = [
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
}
