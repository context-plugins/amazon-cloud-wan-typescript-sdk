<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcAttachments — operations

Accessor: `client.vpcAttachments` · Source: `src/resources/vpc-attachments.ts` · 3 operations · Request and error types: namespace `VpcAttachments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpcAttachment

- **Signature**: `createVpcAttachment(request?: VpcAttachments.CreateVpcAttachmentRequest, options?: RequestOptions): ApiPromise<CreateVpcAttachmentResponse, VpcAttachments.CreateVpcAttachmentError>`
- **Wire**: `POST /vpc-attachments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVpcAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `VpcAttachments.CreateVpcAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpcAttachments.CreateVpcAttachmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `VpcAttachmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VpcAttachmentsRequest` | `vpcAttachmentsRequestSchema` | `src/models/vpc-attachments-request.ts` |
| `CreateVpcAttachmentResponse` | `createVpcAttachmentResponseSchema` | `src/models/create-vpc-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getVpcAttachment

- **Signature**: `getVpcAttachment(request: VpcAttachments.GetVpcAttachmentRequest, options?: RequestOptions): ApiPromise<GetVpcAttachmentResponse, VpcAttachments.GetVpcAttachmentError>`
- **Wire**: `GET /vpc-attachments/{AttachmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetVpcAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `VpcAttachments.GetVpcAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpcAttachments.GetVpcAttachmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetVpcAttachmentResponse` | `getVpcAttachmentResponseSchema` | `src/models/get-vpc-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateVpcAttachment

- **Signature**: `updateVpcAttachment(request: VpcAttachments.UpdateVpcAttachmentRequest, options?: RequestOptions): ApiPromise<UpdateVpcAttachmentResponse, VpcAttachments.UpdateVpcAttachmentError>`
- **Wire**: `PATCH /vpc-attachments/{AttachmentId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateVpcAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `VpcAttachments.UpdateVpcAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpcAttachments.UpdateVpcAttachmentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |
| `body` | `body` | — | `VpcAttachmentsRequestUpdateVpcAttachment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VpcAttachmentsRequestUpdateVpcAttachment` | `vpcAttachmentsRequestUpdateVpcAttachmentSchema` | `src/models/vpc-attachments-request-update-vpc-attachment.ts` |
| `UpdateVpcAttachmentResponse` | `updateVpcAttachmentResponseSchema` | `src/models/update-vpc-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

