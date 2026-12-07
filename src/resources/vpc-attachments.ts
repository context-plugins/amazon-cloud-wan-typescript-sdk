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
  createVpcAttachmentResponseSchema,
  type CreateVpcAttachmentResponse,
} from "../models/create-vpc-attachment-response.js";
import {
  getVpcAttachmentResponseSchema,
  type GetVpcAttachmentResponse,
} from "../models/get-vpc-attachment-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateVpcAttachmentResponseSchema,
  type UpdateVpcAttachmentResponse,
} from "../models/update-vpc-attachment-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  vpcAttachmentsRequestUpdateVpcAttachmentSchema,
  type VpcAttachmentsRequestUpdateVpcAttachment,
} from "../models/vpc-attachments-request-update-vpc-attachment.js";
import {
  vpcAttachmentsRequestSchema,
  type VpcAttachmentsRequest,
} from "../models/vpc-attachments-request.js";
import type { Servers } from "../servers.js";

export class VpcAttachments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc Attachment
   *
   * @remarks
   * Creates a VPC attachment on an edge location of a core network.
   *
   * @returns Success
   *
   * @throws {@link VpcAttachments.CreateVpcAttachmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcAttachment(
    request: VpcAttachments.CreateVpcAttachmentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateVpcAttachmentResponse, VpcAttachments.CreateVpcAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/vpc-attachments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => vpcAttachmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createVpcAttachmentResponseSchema },
        errorFactory: VpcAttachments.CreateVpcAttachmentError,
      },
      options,
    );
  }

  /**
   * Get Vpc Attachment
   *
   * @remarks
   * Returns information about a VPC attachment.
   *
   * @returns Success
   *
   * @throws {@link VpcAttachments.GetVpcAttachmentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getVpcAttachment(
    request: VpcAttachments.GetVpcAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetVpcAttachmentResponse, VpcAttachments.GetVpcAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/vpc-attachments/{AttachmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getVpcAttachmentResponseSchema },
        errorFactory: VpcAttachments.GetVpcAttachmentError,
      },
      options,
    );
  }

  /**
   * Update Vpc Attachment
   *
   * @remarks
   * Updates a VPC attachment.
   *
   * @returns Success
   *
   * @throws {@link VpcAttachments.UpdateVpcAttachmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateVpcAttachment(
    request: VpcAttachments.UpdateVpcAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateVpcAttachmentResponse, VpcAttachments.UpdateVpcAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/vpc-attachments/{AttachmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => vpcAttachmentsRequestUpdateVpcAttachmentSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateVpcAttachmentResponseSchema },
        errorFactory: VpcAttachments.UpdateVpcAttachmentError,
      },
      options,
    );
  }
}

export namespace VpcAttachments {
  export type CreateVpcAttachmentRequest = {
    body?: VpcAttachmentsRequest;
  };

  export class CreateVpcAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVpcAttachmentError> = [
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

  export type GetVpcAttachmentRequest = {
    /** The ID of the attachment. */
    attachmentId: string;
  };

  export class GetVpcAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVpcAttachmentError> = [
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

  export type UpdateVpcAttachmentRequest = {
    /** The ID of the attachment. */
    attachmentId: string;
    body?: VpcAttachmentsRequestUpdateVpcAttachment;
  };

  export class UpdateVpcAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVpcAttachmentError> = [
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
