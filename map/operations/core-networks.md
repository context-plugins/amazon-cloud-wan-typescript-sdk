<!-- Generated file — do not edit; regenerated with the SDK. -->

# CoreNetworks — operations

Accessor: `client.coreNetworks` · Source: `src/resources/core-networks.ts` · 6 operations · Request and error types: namespace `CoreNetworks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCoreNetwork

- **Signature**: `createCoreNetwork(request?: CoreNetworks.CreateCoreNetworkRequest, options?: RequestOptions): ApiPromise<CreateCoreNetworkResponse, CoreNetworks.CreateCoreNetworkError>`
- **Wire**: `POST /core-networks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCoreNetworkResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `CoreNetworks.CreateCoreNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"coreNetworkPolicyException"` [400] `CoreNetworkPolicyException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CoreNetworks.CreateCoreNetworkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CoreNetworksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CoreNetworksRequest` | `coreNetworksRequestSchema` | `src/models/core-networks-request.ts` |
| `CreateCoreNetworkResponse` | `createCoreNetworkResponseSchema` | `src/models/create-core-network-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `CoreNetworkPolicyException` | `coreNetworkPolicyExceptionSchema` | `src/models/core-network-policy-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteCoreNetwork

- **Signature**: `deleteCoreNetwork(request: CoreNetworks.DeleteCoreNetworkRequest, options?: RequestOptions): ApiPromise<DeleteCoreNetworkResponse, CoreNetworks.DeleteCoreNetworkError>`
- **Wire**: `DELETE /core-networks/{CoreNetworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCoreNetworkResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `CoreNetworks.DeleteCoreNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CoreNetworks.DeleteCoreNetworkRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteCoreNetworkResponse` | `deleteCoreNetworkResponseSchema` | `src/models/delete-core-network-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCoreNetworkPrefixListAssociation

- **Signature**: `deleteCoreNetworkPrefixListAssociation(request: CoreNetworks.DeleteCoreNetworkPrefixListAssociationRequest, options?: RequestOptions): ApiPromise<DeleteCoreNetworkPrefixListAssociationResponse, CoreNetworks.DeleteCoreNetworkPrefixListAssociationError>`
- **Wire**: `DELETE /prefix-list/{PrefixListArn}/core-network/{CoreNetworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCoreNetworkPrefixListAssociationResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `CoreNetworks.DeleteCoreNetworkPrefixListAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CoreNetworks.DeleteCoreNetworkPrefixListAssociationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `prefixListArn` | `path` | `PrefixListArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteCoreNetworkPrefixListAssociationResponse` | `deleteCoreNetworkPrefixListAssociationResponseSchema` | `src/models/delete-core-network-prefix-list-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCoreNetwork

- **Signature**: `getCoreNetwork(request: CoreNetworks.GetCoreNetworkRequest, options?: RequestOptions): ApiPromise<GetCoreNetworkResponse, CoreNetworks.GetCoreNetworkError>`
- **Wire**: `GET /core-networks/{CoreNetworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCoreNetworkResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `CoreNetworks.GetCoreNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CoreNetworks.GetCoreNetworkRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCoreNetworkResponse` | `getCoreNetworkResponseSchema` | `src/models/get-core-network-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCoreNetworks

- **Signature**: `listCoreNetworks(request?: CoreNetworks.ListCoreNetworksRequest, options?: RequestOptions): ApiPromise<ListCoreNetworksResponse, CoreNetworks.ListCoreNetworksError>`
- **Wire**: `GET /core-networks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCoreNetworksResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `CoreNetworks.ListCoreNetworksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CoreNetworks.ListCoreNetworksRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCoreNetworksResponse` | `listCoreNetworksResponseSchema` | `src/models/list-core-networks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateCoreNetwork

- **Signature**: `updateCoreNetwork(request: CoreNetworks.UpdateCoreNetworkRequest, options?: RequestOptions): ApiPromise<UpdateCoreNetworkResponse, CoreNetworks.UpdateCoreNetworkError>`
- **Wire**: `PATCH /core-networks/{CoreNetworkId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCoreNetworkResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `CoreNetworks.UpdateCoreNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CoreNetworks.UpdateCoreNetworkRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `body` | `body` | — | `CoreNetworksRequestUpdateCoreNetwork` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CoreNetworksRequestUpdateCoreNetwork` | `coreNetworksRequestUpdateCoreNetworkSchema` | `src/models/core-networks-request-update-core-network.ts` |
| `UpdateCoreNetworkResponse` | `updateCoreNetworkResponseSchema` | `src/models/update-core-network-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

