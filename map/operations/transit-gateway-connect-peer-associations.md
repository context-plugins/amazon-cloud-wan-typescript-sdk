<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayConnectPeerAssociations — operations

Accessor: `client.transitGatewayConnectPeerAssociations` · Source: `src/resources/transit-gateway-connect-peer-associations.ts` · 3 operations · Request and error types: namespace `TransitGatewayConnectPeerAssociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateTransitGatewayConnectPeer

- **Signature**: `associateTransitGatewayConnectPeer(request: TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerRequest, options?: RequestOptions): ApiPromise<AssociateTransitGatewayConnectPeerResponse, TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerError>`
- **Wire**: `POST /global-networks/{GlobalNetworkId}/transit-gateway-connect-peer-associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateTransitGatewayConnectPeerResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksTransitGatewayConnectPeerAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksTransitGatewayConnectPeerAssociationsRequest` | `globalNetworksTransitGatewayConnectPeerAssociationsRequestSchema` | `src/models/global-networks-transit-gateway-connect-peer-associations-request.ts` |
| `AssociateTransitGatewayConnectPeerResponse` | `associateTransitGatewayConnectPeerResponseSchema` | `src/models/associate-transit-gateway-connect-peer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disassociateTransitGatewayConnectPeer

- **Signature**: `disassociateTransitGatewayConnectPeer(request: TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerRequest, options?: RequestOptions): ApiPromise<DisassociateTransitGatewayConnectPeerResponse, TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerError>`
- **Wire**: `DELETE /global-networks/{GlobalNetworkId}/transit-gateway-connect-peer-associations/{TransitGatewayConnectPeerArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateTransitGatewayConnectPeerResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `transitGatewayConnectPeerArn` | `path` | `TransitGatewayConnectPeerArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateTransitGatewayConnectPeerResponse` | `disassociateTransitGatewayConnectPeerResponseSchema` | `src/models/disassociate-transit-gateway-connect-peer-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getTransitGatewayConnectPeerAssociations

- **Signature**: `getTransitGatewayConnectPeerAssociations(request: TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsRequest, options?: RequestOptions): ApiPromise<GetTransitGatewayConnectPeerAssociationsResponse, TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/transit-gateway-connect-peer-associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTransitGatewayConnectPeerAssociationsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `transitGatewayConnectPeerArns` | `query` | — | `string[]` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTransitGatewayConnectPeerAssociationsResponse` | `getTransitGatewayConnectPeerAssociationsResponseSchema` | `src/models/get-transit-gateway-connect-peer-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

