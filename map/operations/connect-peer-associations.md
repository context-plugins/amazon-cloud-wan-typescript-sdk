<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConnectPeerAssociations — operations

Accessor: `client.connectPeerAssociations` · Source: `src/resources/connect-peer-associations.ts` · 3 operations · Request and error types: namespace `ConnectPeerAssociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateConnectPeer

- **Signature**: `associateConnectPeer(request: ConnectPeerAssociations.AssociateConnectPeerRequest, options?: RequestOptions): ApiPromise<AssociateConnectPeerResponse, ConnectPeerAssociations.AssociateConnectPeerError>`
- **Wire**: `POST /global-networks/{GlobalNetworkId}/connect-peer-associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateConnectPeerResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `ConnectPeerAssociations.AssociateConnectPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectPeerAssociations.AssociateConnectPeerRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksConnectPeerAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksConnectPeerAssociationsRequest` | `globalNetworksConnectPeerAssociationsRequestSchema` | `src/models/global-networks-connect-peer-associations-request.ts` |
| `AssociateConnectPeerResponse` | `associateConnectPeerResponseSchema` | `src/models/associate-connect-peer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disassociateConnectPeer

- **Signature**: `disassociateConnectPeer(request: ConnectPeerAssociations.DisassociateConnectPeerRequest, options?: RequestOptions): ApiPromise<DisassociateConnectPeerResponse, ConnectPeerAssociations.DisassociateConnectPeerError>`
- **Wire**: `DELETE /global-networks/{GlobalNetworkId}/connect-peer-associations/{ConnectPeerId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateConnectPeerResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `ConnectPeerAssociations.DisassociateConnectPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectPeerAssociations.DisassociateConnectPeerRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `connectPeerId` | `path` | `ConnectPeerId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateConnectPeerResponse` | `disassociateConnectPeerResponseSchema` | `src/models/disassociate-connect-peer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConnectPeerAssociations

- **Signature**: `getConnectPeerAssociations(request: ConnectPeerAssociations.GetConnectPeerAssociationsRequest, options?: RequestOptions): ApiPromise<GetConnectPeerAssociationsResponse, ConnectPeerAssociations.GetConnectPeerAssociationsError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/connect-peer-associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectPeerAssociationsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `ConnectPeerAssociations.GetConnectPeerAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectPeerAssociations.GetConnectPeerAssociationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `connectPeerIds` | `query` | — | `string[]` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectPeerAssociationsResponse` | `getConnectPeerAssociationsResponseSchema` | `src/models/get-connect-peer-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

