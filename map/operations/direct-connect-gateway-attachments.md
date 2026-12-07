<!-- Generated file — do not edit; regenerated with the SDK. -->

# DirectConnectGatewayAttachments — operations

Accessor: `client.directConnectGatewayAttachments` · Source: `src/resources/direct-connect-gateway-attachments.ts` · 3 operations · Request and error types: namespace `DirectConnectGatewayAttachments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDirectConnectGatewayAttachment

- **Signature**: `createDirectConnectGatewayAttachment(request?: DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentRequest, options?: RequestOptions): ApiPromise<CreateDirectConnectGatewayAttachmentResponse, DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentError>`
- **Wire**: `POST /direct-connect-gateway-attachments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDirectConnectGatewayAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DirectConnectGatewayAttachmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DirectConnectGatewayAttachmentsRequest` | `directConnectGatewayAttachmentsRequestSchema` | `src/models/direct-connect-gateway-attachments-request.ts` |
| `CreateDirectConnectGatewayAttachmentResponse` | `createDirectConnectGatewayAttachmentResponseSchema` | `src/models/create-direct-connect-gateway-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDirectConnectGatewayAttachment

- **Signature**: `getDirectConnectGatewayAttachment(request: DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentRequest, options?: RequestOptions): ApiPromise<GetDirectConnectGatewayAttachmentResponse, DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentError>`
- **Wire**: `GET /direct-connect-gateway-attachments/{AttachmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDirectConnectGatewayAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDirectConnectGatewayAttachmentResponse` | `getDirectConnectGatewayAttachmentResponseSchema` | `src/models/get-direct-connect-gateway-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateDirectConnectGatewayAttachment

- **Signature**: `updateDirectConnectGatewayAttachment(request: DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentRequest, options?: RequestOptions): ApiPromise<UpdateDirectConnectGatewayAttachmentResponse, DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentError>`
- **Wire**: `PATCH /direct-connect-gateway-attachments/{AttachmentId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDirectConnectGatewayAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |
| `body` | `body` | — | `DirectConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DirectConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachment` | `directConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachmentSchema` | `src/models/direct-connect-gateway-attachments-request-update-direct-connect-gateway-attachment.ts` |
| `UpdateDirectConnectGatewayAttachmentResponse` | `updateDirectConnectGatewayAttachmentResponseSchema` | `src/models/update-direct-connect-gateway-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

