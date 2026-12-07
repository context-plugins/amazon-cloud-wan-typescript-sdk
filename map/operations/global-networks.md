<!-- Generated file — do not edit; regenerated with the SDK. -->

# GlobalNetworks — operations

Accessor: `client.globalNetworks` · Source: `src/resources/global-networks.ts` · 4 operations · Request and error types: namespace `GlobalNetworks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGlobalNetwork

- **Signature**: `createGlobalNetwork(request?: GlobalNetworks.CreateGlobalNetworkRequest, options?: RequestOptions): ApiPromise<CreateGlobalNetworkResponse, GlobalNetworks.CreateGlobalNetworkError>`
- **Wire**: `POST /global-networks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGlobalNetworkResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `GlobalNetworks.CreateGlobalNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalNetworks.CreateGlobalNetworkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GlobalNetworksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksRequest` | `globalNetworksRequestSchema` | `src/models/global-networks-request.ts` |
| `CreateGlobalNetworkResponse` | `createGlobalNetworkResponseSchema` | `src/models/create-global-network-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteGlobalNetwork

- **Signature**: `deleteGlobalNetwork(request: GlobalNetworks.DeleteGlobalNetworkRequest, options?: RequestOptions): ApiPromise<DeleteGlobalNetworkResponse, GlobalNetworks.DeleteGlobalNetworkError>`
- **Wire**: `DELETE /global-networks/{GlobalNetworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteGlobalNetworkResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `GlobalNetworks.DeleteGlobalNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalNetworks.DeleteGlobalNetworkRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteGlobalNetworkResponse` | `deleteGlobalNetworkResponseSchema` | `src/models/delete-global-network-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeGlobalNetworks

- **Signature**: `describeGlobalNetworks(request?: GlobalNetworks.DescribeGlobalNetworksRequest, options?: RequestOptions): ApiPromise<DescribeGlobalNetworksResponse, GlobalNetworks.DescribeGlobalNetworksError>`
- **Wire**: `GET /global-networks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeGlobalNetworksResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `GlobalNetworks.DescribeGlobalNetworksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalNetworks.DescribeGlobalNetworksRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `globalNetworkIds` | `query` | `string[]` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeGlobalNetworksResponse` | `describeGlobalNetworksResponseSchema` | `src/models/describe-global-networks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateGlobalNetwork

- **Signature**: `updateGlobalNetwork(request: GlobalNetworks.UpdateGlobalNetworkRequest, options?: RequestOptions): ApiPromise<UpdateGlobalNetworkResponse, GlobalNetworks.UpdateGlobalNetworkError>`
- **Wire**: `PATCH /global-networks/{GlobalNetworkId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGlobalNetworkResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `GlobalNetworks.UpdateGlobalNetworkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GlobalNetworks.UpdateGlobalNetworkRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksRequestUpdateGlobalNetwork` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksRequestUpdateGlobalNetwork` | `globalNetworksRequestUpdateGlobalNetworkSchema` | `src/models/global-networks-request-update-global-network.ts` |
| `UpdateGlobalNetworkResponse` | `updateGlobalNetworkResponseSchema` | `src/models/update-global-network-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

