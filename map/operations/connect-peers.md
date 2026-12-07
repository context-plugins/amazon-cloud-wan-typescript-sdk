<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConnectPeers — operations

Accessor: `client.connectPeers` · Source: `src/resources/connect-peers.ts` · 4 operations · Request and error types: namespace `ConnectPeers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConnectPeer

- **Signature**: `createConnectPeer(request?: ConnectPeers.CreateConnectPeerRequest, options?: RequestOptions): ApiPromise<CreateConnectPeerResponse, ConnectPeers.CreateConnectPeerError>`
- **Wire**: `POST /connect-peers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConnectPeerResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `ConnectPeers.CreateConnectPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectPeers.CreateConnectPeerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectPeersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectPeersRequest` | `connectPeersRequestSchema` | `src/models/connect-peers-request.ts` |
| `CreateConnectPeerResponse` | `createConnectPeerResponseSchema` | `src/models/create-connect-peer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteConnectPeer

- **Signature**: `deleteConnectPeer(request: ConnectPeers.DeleteConnectPeerRequest, options?: RequestOptions): ApiPromise<DeleteConnectPeerResponse, ConnectPeers.DeleteConnectPeerError>`
- **Wire**: `DELETE /connect-peers/{ConnectPeerId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteConnectPeerResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `ConnectPeers.DeleteConnectPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectPeers.DeleteConnectPeerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectPeerId` | `path` | `ConnectPeerId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteConnectPeerResponse` | `deleteConnectPeerResponseSchema` | `src/models/delete-connect-peer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConnectPeer

- **Signature**: `getConnectPeer(request: ConnectPeers.GetConnectPeerRequest, options?: RequestOptions): ApiPromise<GetConnectPeerResponse, ConnectPeers.GetConnectPeerError>`
- **Wire**: `GET /connect-peers/{ConnectPeerId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectPeerResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `ConnectPeers.GetConnectPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectPeers.GetConnectPeerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectPeerId` | `path` | `ConnectPeerId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectPeerResponse` | `getConnectPeerResponseSchema` | `src/models/get-connect-peer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listConnectPeers

- **Signature**: `listConnectPeers(request?: ConnectPeers.ListConnectPeersRequest, options?: RequestOptions): ApiPromise<ListConnectPeersResponse, ConnectPeers.ListConnectPeersError>`
- **Wire**: `GET /connect-peers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListConnectPeersResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `ConnectPeers.ListConnectPeersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectPeers.ListConnectPeersRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreNetworkId` | `query` | `string` | no |
| `connectAttachmentId` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConnectPeersResponse` | `listConnectPeersResponseSchema` | `src/models/list-connect-peers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

