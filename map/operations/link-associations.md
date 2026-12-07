<!-- Generated file — do not edit; regenerated with the SDK. -->

# LinkAssociations — operations

Accessor: `client.linkAssociations` · Source: `src/resources/link-associations.ts` · 3 operations · Request and error types: namespace `LinkAssociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateLink

- **Signature**: `associateLink(request: LinkAssociations.AssociateLinkRequest, options?: RequestOptions): ApiPromise<AssociateLinkResponse, LinkAssociations.AssociateLinkError>`
- **Wire**: `POST /global-networks/{GlobalNetworkId}/link-associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateLinkResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `LinkAssociations.AssociateLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LinkAssociations.AssociateLinkRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksLinkAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksLinkAssociationsRequest` | `globalNetworksLinkAssociationsRequestSchema` | `src/models/global-networks-link-associations-request.ts` |
| `AssociateLinkResponse` | `associateLinkResponseSchema` | `src/models/associate-link-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disassociateLink

- **Signature**: `disassociateLink(request: LinkAssociations.DisassociateLinkRequest, options?: RequestOptions): ApiPromise<DisassociateLinkResponse, LinkAssociations.DisassociateLinkError>`
- **Wire**: `DELETE /global-networks/{GlobalNetworkId}/link-associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateLinkResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `LinkAssociations.DisassociateLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LinkAssociations.DisassociateLinkRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `deviceId` | `query` | — | `string` | yes |
| `linkId` | `query` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateLinkResponse` | `disassociateLinkResponseSchema` | `src/models/disassociate-link-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getLinkAssociations

- **Signature**: `getLinkAssociations(request: LinkAssociations.GetLinkAssociationsRequest, options?: RequestOptions): ApiPromise<GetLinkAssociationsResponse, LinkAssociations.GetLinkAssociationsError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/link-associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLinkAssociationsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `LinkAssociations.GetLinkAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LinkAssociations.GetLinkAssociationsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `deviceId` | `query` | — | `string` | no |
| `linkId` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLinkAssociationsResponse` | `getLinkAssociationsResponseSchema` | `src/models/get-link-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

