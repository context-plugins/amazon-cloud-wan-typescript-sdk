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
  createDirectConnectGatewayAttachmentResponseSchema,
  type CreateDirectConnectGatewayAttachmentResponse,
} from "../models/create-direct-connect-gateway-attachment-response.js";
import {
  directConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachmentSchema,
  type DirectConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachment,
} from "../models/direct-connect-gateway-attachments-request-update-direct-connect-gateway-attachment.js";
import {
  directConnectGatewayAttachmentsRequestSchema,
  type DirectConnectGatewayAttachmentsRequest,
} from "../models/direct-connect-gateway-attachments-request.js";
import {
  getDirectConnectGatewayAttachmentResponseSchema,
  type GetDirectConnectGatewayAttachmentResponse,
} from "../models/get-direct-connect-gateway-attachment-response.js";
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
  updateDirectConnectGatewayAttachmentResponseSchema,
  type UpdateDirectConnectGatewayAttachmentResponse,
} from "../models/update-direct-connect-gateway-attachment-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class DirectConnectGatewayAttachments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Direct Connect Gateway Attachment
   *
   * @remarks
   * Creates an Amazon Web Services Direct Connect gateway attachment
   *
   * @returns Success
   *
   * @throws {@link DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDirectConnectGatewayAttachment(
    request: DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateDirectConnectGatewayAttachmentResponse,
    DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/direct-connect-gateway-attachments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => directConnectGatewayAttachmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDirectConnectGatewayAttachmentResponseSchema },
        errorFactory: DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentError,
      },
      options,
    );
  }

  /**
   * Get Direct Connect Gateway Attachment
   *
   * @remarks
   * Returns information about a specific Amazon Web Services Direct Connect gateway attachment.
   *
   * @returns Success
   *
   * @throws {@link DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDirectConnectGatewayAttachment(
    request: DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetDirectConnectGatewayAttachmentResponse,
    DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/direct-connect-gateway-attachments/{AttachmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDirectConnectGatewayAttachmentResponseSchema },
        errorFactory: DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentError,
      },
      options,
    );
  }

  /**
   * Update Direct Connect Gateway Attachment
   *
   * @remarks
   * Updates the edge locations associated with an Amazon Web Services Direct Connect gateway
   * attachment.
   *
   * @returns Success
   *
   * @throws {@link DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDirectConnectGatewayAttachment(
    request: DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateDirectConnectGatewayAttachmentResponse,
    DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/direct-connect-gateway-attachments/{AttachmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => directConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachmentSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateDirectConnectGatewayAttachmentResponseSchema },
        errorFactory: DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentError,
      },
      options,
    );
  }
}

export namespace DirectConnectGatewayAttachments {
  export type CreateDirectConnectGatewayAttachmentRequest = {
    body?: DirectConnectGatewayAttachmentsRequest;
  };

  export class CreateDirectConnectGatewayAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDirectConnectGatewayAttachmentError> = [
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

  export type GetDirectConnectGatewayAttachmentRequest = {
    /** The ID of the Direct Connect gateway attachment that you want to see details about. */
    attachmentId: string;
  };

  export class GetDirectConnectGatewayAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDirectConnectGatewayAttachmentError> = [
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

  export type UpdateDirectConnectGatewayAttachmentRequest = {
    /** The ID of the Direct Connect gateway attachment for the updated edge locations. */
    attachmentId: string;
    body?: DirectConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachment;
  };

  export class UpdateDirectConnectGatewayAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDirectConnectGatewayAttachmentError> = [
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
