<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 40 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptAttachment

- **Signature**: `acceptAttachment(request: Operations.AcceptAttachmentRequest, options?: RequestOptions): ApiPromise<AcceptAttachmentResponse, Operations.AcceptAttachmentError>`
- **Wire**: `POST /attachments/{AttachmentId}/accept`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AcceptAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.AcceptAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AcceptAttachmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AcceptAttachmentResponse` | `acceptAttachmentResponseSchema` | `src/models/accept-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createConnectAttachment

- **Signature**: `createConnectAttachment(request?: Operations.CreateConnectAttachmentRequest, options?: RequestOptions): ApiPromise<CreateConnectAttachmentResponse, Operations.CreateConnectAttachmentError>`
- **Wire**: `POST /connect-attachments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConnectAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.CreateConnectAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateConnectAttachmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectAttachmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectAttachmentsRequest` | `connectAttachmentsRequestSchema` | `src/models/connect-attachments-request.ts` |
| `CreateConnectAttachmentResponse` | `createConnectAttachmentResponseSchema` | `src/models/create-connect-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createCoreNetworkPrefixListAssociation

- **Signature**: `createCoreNetworkPrefixListAssociation(request?: Operations.CreateCoreNetworkPrefixListAssociationRequest, options?: RequestOptions): ApiPromise<CreateCoreNetworkPrefixListAssociationResponse, Operations.CreateCoreNetworkPrefixListAssociationError>`
- **Wire**: `POST /prefix-list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCoreNetworkPrefixListAssociationResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.CreateCoreNetworkPrefixListAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateCoreNetworkPrefixListAssociationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PrefixListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PrefixListRequest` | `prefixListRequestSchema` | `src/models/prefix-list-request.ts` |
| `CreateCoreNetworkPrefixListAssociationResponse` | `createCoreNetworkPrefixListAssociationResponseSchema` | `src/models/create-core-network-prefix-list-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createSiteToSiteVpnAttachment

- **Signature**: `createSiteToSiteVpnAttachment(request?: Operations.CreateSiteToSiteVpnAttachmentRequest, options?: RequestOptions): ApiPromise<CreateSiteToSiteVpnAttachmentResponse, Operations.CreateSiteToSiteVpnAttachmentError>`
- **Wire**: `POST /site-to-site-vpn-attachments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSiteToSiteVpnAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.CreateSiteToSiteVpnAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateSiteToSiteVpnAttachmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SiteToSiteVpnAttachmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SiteToSiteVpnAttachmentsRequest` | `siteToSiteVpnAttachmentsRequestSchema` | `src/models/site-to-site-vpn-attachments-request.ts` |
| `CreateSiteToSiteVpnAttachmentResponse` | `createSiteToSiteVpnAttachmentResponseSchema` | `src/models/create-site-to-site-vpn-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createTransitGatewayPeering

- **Signature**: `createTransitGatewayPeering(request?: Operations.CreateTransitGatewayPeeringRequest, options?: RequestOptions): ApiPromise<CreateTransitGatewayPeeringResponse, Operations.CreateTransitGatewayPeeringError>`
- **Wire**: `POST /transit-gateway-peerings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTransitGatewayPeeringResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.CreateTransitGatewayPeeringError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateTransitGatewayPeeringRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TransitGatewayPeeringsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TransitGatewayPeeringsRequest` | `transitGatewayPeeringsRequestSchema` | `src/models/transit-gateway-peerings-request.ts` |
| `CreateTransitGatewayPeeringResponse` | `createTransitGatewayPeeringResponseSchema` | `src/models/create-transit-gateway-peering-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createTransitGatewayRouteTableAttachment

- **Signature**: `createTransitGatewayRouteTableAttachment(request?: Operations.CreateTransitGatewayRouteTableAttachmentRequest, options?: RequestOptions): ApiPromise<CreateTransitGatewayRouteTableAttachmentResponse, Operations.CreateTransitGatewayRouteTableAttachmentError>`
- **Wire**: `POST /transit-gateway-route-table-attachments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTransitGatewayRouteTableAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.CreateTransitGatewayRouteTableAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateTransitGatewayRouteTableAttachmentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TransitGatewayRouteTableAttachmentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TransitGatewayRouteTableAttachmentsRequest` | `transitGatewayRouteTableAttachmentsRequestSchema` | `src/models/transit-gateway-route-table-attachments-request.ts` |
| `CreateTransitGatewayRouteTableAttachmentResponse` | `createTransitGatewayRouteTableAttachmentResponseSchema` | `src/models/create-transit-gateway-route-table-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAttachment

- **Signature**: `deleteAttachment(request: Operations.DeleteAttachmentRequest, options?: RequestOptions): ApiPromise<DeleteAttachmentResponse, Operations.DeleteAttachmentError>`
- **Wire**: `DELETE /attachments/{AttachmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.DeleteAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteAttachmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteAttachmentResponse` | `deleteAttachmentResponseSchema` | `src/models/delete-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCoreNetworkPolicyVersion

- **Signature**: `deleteCoreNetworkPolicyVersion(request: Operations.DeleteCoreNetworkPolicyVersionRequest, options?: RequestOptions): ApiPromise<DeleteCoreNetworkPolicyVersionResponse, Operations.DeleteCoreNetworkPolicyVersionError>`
- **Wire**: `DELETE /core-networks/{CoreNetworkId}/core-network-policy-versions/{PolicyVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCoreNetworkPolicyVersionResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.DeleteCoreNetworkPolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteCoreNetworkPolicyVersionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `policyVersionId` | `path` | `PolicyVersionId` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteCoreNetworkPolicyVersionResponse` | `deleteCoreNetworkPolicyVersionResponseSchema` | `src/models/delete-core-network-policy-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deletePeering

- **Signature**: `deletePeering(request: Operations.DeletePeeringRequest, options?: RequestOptions): ApiPromise<DeletePeeringResponse, Operations.DeletePeeringError>`
- **Wire**: `DELETE /peerings/{PeeringId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePeeringResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.DeletePeeringError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeletePeeringRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `peeringId` | `path` | `PeeringId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePeeringResponse` | `deletePeeringResponseSchema` | `src/models/delete-peering-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### executeCoreNetworkChangeSet

- **Signature**: `executeCoreNetworkChangeSet(request: Operations.ExecuteCoreNetworkChangeSetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.ExecuteCoreNetworkChangeSetError>`
- **Wire**: `POST /core-networks/{CoreNetworkId}/core-network-change-sets/{PolicyVersionId}/execute`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.ExecuteCoreNetworkChangeSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExecuteCoreNetworkChangeSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `policyVersionId` | `path` | `PolicyVersionId` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConnectAttachment

- **Signature**: `getConnectAttachment(request: Operations.GetConnectAttachmentRequest, options?: RequestOptions): ApiPromise<GetConnectAttachmentResponse, Operations.GetConnectAttachmentError>`
- **Wire**: `GET /connect-attachments/{AttachmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetConnectAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetConnectAttachmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectAttachmentResponse` | `getConnectAttachmentResponseSchema` | `src/models/get-connect-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCoreNetworkChangeEvents

- **Signature**: `getCoreNetworkChangeEvents(request: Operations.GetCoreNetworkChangeEventsRequest, options?: RequestOptions): ApiPromise<GetCoreNetworkChangeEventsResponse, Operations.GetCoreNetworkChangeEventsError>`
- **Wire**: `GET /core-networks/{CoreNetworkId}/core-network-change-events/{PolicyVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCoreNetworkChangeEventsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetCoreNetworkChangeEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCoreNetworkChangeEventsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `policyVersionId` | `path` | `PolicyVersionId` | `number` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCoreNetworkChangeEventsResponse` | `getCoreNetworkChangeEventsResponseSchema` | `src/models/get-core-network-change-events-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCoreNetworkChangeSet

- **Signature**: `getCoreNetworkChangeSet(request: Operations.GetCoreNetworkChangeSetRequest, options?: RequestOptions): ApiPromise<GetCoreNetworkChangeSetResponse, Operations.GetCoreNetworkChangeSetError>`
- **Wire**: `GET /core-networks/{CoreNetworkId}/core-network-change-sets/{PolicyVersionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCoreNetworkChangeSetResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetCoreNetworkChangeSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCoreNetworkChangeSetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `policyVersionId` | `path` | `PolicyVersionId` | `number` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCoreNetworkChangeSetResponse` | `getCoreNetworkChangeSetResponseSchema` | `src/models/get-core-network-change-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCoreNetworkPolicy

- **Signature**: `getCoreNetworkPolicy(request: Operations.GetCoreNetworkPolicyRequest, options?: RequestOptions): ApiPromise<GetCoreNetworkPolicyResponse, Operations.GetCoreNetworkPolicyError>`
- **Wire**: `GET /core-networks/{CoreNetworkId}/core-network-policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCoreNetworkPolicyResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetCoreNetworkPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCoreNetworkPolicyRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `policyVersionId` | `query` | — | `number` | no |
| `alias` | `query` | — | `AliasGetCoreNetworkPolicy` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AliasGetCoreNetworkPolicy` | `aliasGetCoreNetworkPolicySchema` | `src/models/alias-get-core-network-policy.ts` |
| `GetCoreNetworkPolicyResponse` | `getCoreNetworkPolicyResponseSchema` | `src/models/get-core-network-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getNetworkResourceCounts

- **Signature**: `getNetworkResourceCounts(request: Operations.GetNetworkResourceCountsRequest, options?: RequestOptions): ApiPromise<GetNetworkResourceCountsResponse, Operations.GetNetworkResourceCountsError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/network-resource-count`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetNetworkResourceCountsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetNetworkResourceCountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetNetworkResourceCountsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `resourceType` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetNetworkResourceCountsResponse` | `getNetworkResourceCountsResponseSchema` | `src/models/get-network-resource-counts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getNetworkResourceRelationships

- **Signature**: `getNetworkResourceRelationships(request: Operations.GetNetworkResourceRelationshipsRequest, options?: RequestOptions): ApiPromise<GetNetworkResourceRelationshipsResponse, Operations.GetNetworkResourceRelationshipsError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/network-resource-relationships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetNetworkResourceRelationshipsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetNetworkResourceRelationshipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetNetworkResourceRelationshipsRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `coreNetworkId` | `query` | — | `string` | no |
| `registeredGatewayArn` | `query` | — | `string` | no |
| `awsRegion` | `query` | — | `string` | no |
| `accountId` | `query` | — | `string` | no |
| `resourceType` | `query` | — | `string` | no |
| `resourceArn` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetNetworkResourceRelationshipsResponse` | `getNetworkResourceRelationshipsResponseSchema` | `src/models/get-network-resource-relationships-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getNetworkResources

- **Signature**: `getNetworkResources(request: Operations.GetNetworkResourcesRequest, options?: RequestOptions): ApiPromise<GetNetworkResourcesResponse, Operations.GetNetworkResourcesError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/network-resources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetNetworkResourcesResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetNetworkResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetNetworkResourcesRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `coreNetworkId` | `query` | — | `string` | no |
| `registeredGatewayArn` | `query` | — | `string` | no |
| `awsRegion` | `query` | — | `string` | no |
| `accountId` | `query` | — | `string` | no |
| `resourceType` | `query` | — | `string` | no |
| `resourceArn` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetNetworkResourcesResponse` | `getNetworkResourcesResponseSchema` | `src/models/get-network-resources-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getNetworkRoutes

- **Signature**: `getNetworkRoutes(request: Operations.GetNetworkRoutesRequest, options?: RequestOptions): ApiPromise<GetNetworkRoutesResponse, Operations.GetNetworkRoutesError>`
- **Wire**: `POST /global-networks/{GlobalNetworkId}/network-routes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetNetworkRoutesResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetNetworkRoutesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetNetworkRoutesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksNetworkRoutesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksNetworkRoutesRequest` | `globalNetworksNetworkRoutesRequestSchema` | `src/models/global-networks-network-routes-request.ts` |
| `GetNetworkRoutesResponse` | `getNetworkRoutesResponseSchema` | `src/models/get-network-routes-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getNetworkTelemetry

- **Signature**: `getNetworkTelemetry(request: Operations.GetNetworkTelemetryRequest, options?: RequestOptions): ApiPromise<GetNetworkTelemetryResponse, Operations.GetNetworkTelemetryError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/network-telemetry`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetNetworkTelemetryResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetNetworkTelemetryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetNetworkTelemetryRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `coreNetworkId` | `query` | — | `string` | no |
| `registeredGatewayArn` | `query` | — | `string` | no |
| `awsRegion` | `query` | — | `string` | no |
| `accountId` | `query` | — | `string` | no |
| `resourceType` | `query` | — | `string` | no |
| `resourceArn` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetNetworkTelemetryResponse` | `getNetworkTelemetryResponseSchema` | `src/models/get-network-telemetry-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getRouteAnalysis

- **Signature**: `getRouteAnalysis(request: Operations.GetRouteAnalysisRequest, options?: RequestOptions): ApiPromise<GetRouteAnalysisResponse, Operations.GetRouteAnalysisError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/route-analyses/{RouteAnalysisId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRouteAnalysisResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetRouteAnalysisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRouteAnalysisRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `routeAnalysisId` | `path` | `RouteAnalysisId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRouteAnalysisResponse` | `getRouteAnalysisResponseSchema` | `src/models/get-route-analysis-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSiteToSiteVpnAttachment

- **Signature**: `getSiteToSiteVpnAttachment(request: Operations.GetSiteToSiteVpnAttachmentRequest, options?: RequestOptions): ApiPromise<GetSiteToSiteVpnAttachmentResponse, Operations.GetSiteToSiteVpnAttachmentError>`
- **Wire**: `GET /site-to-site-vpn-attachments/{AttachmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSiteToSiteVpnAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetSiteToSiteVpnAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSiteToSiteVpnAttachmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSiteToSiteVpnAttachmentResponse` | `getSiteToSiteVpnAttachmentResponseSchema` | `src/models/get-site-to-site-vpn-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getTransitGatewayPeering

- **Signature**: `getTransitGatewayPeering(request: Operations.GetTransitGatewayPeeringRequest, options?: RequestOptions): ApiPromise<GetTransitGatewayPeeringResponse, Operations.GetTransitGatewayPeeringError>`
- **Wire**: `GET /transit-gateway-peerings/{PeeringId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTransitGatewayPeeringResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetTransitGatewayPeeringError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTransitGatewayPeeringRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `peeringId` | `path` | `PeeringId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTransitGatewayPeeringResponse` | `getTransitGatewayPeeringResponseSchema` | `src/models/get-transit-gateway-peering-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getTransitGatewayRouteTableAttachment

- **Signature**: `getTransitGatewayRouteTableAttachment(request: Operations.GetTransitGatewayRouteTableAttachmentRequest, options?: RequestOptions): ApiPromise<GetTransitGatewayRouteTableAttachmentResponse, Operations.GetTransitGatewayRouteTableAttachmentError>`
- **Wire**: `GET /transit-gateway-route-table-attachments/{AttachmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTransitGatewayRouteTableAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.GetTransitGatewayRouteTableAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTransitGatewayRouteTableAttachmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTransitGatewayRouteTableAttachmentResponse` | `getTransitGatewayRouteTableAttachmentResponseSchema` | `src/models/get-transit-gateway-route-table-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAttachmentNatConfigurations

- **Signature**: `listAttachmentNatConfigurations(request?: Operations.ListAttachmentNatConfigurationsRequest, options?: RequestOptions): ApiPromise<ListAttachmentNatConfigurationsResponse, Operations.ListAttachmentNatConfigurationsError>`
- **Wire**: `POST /nat-configurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAttachmentNatConfigurationsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.ListAttachmentNatConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAttachmentNatConfigurationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NatConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NatConfigurationsRequest` | `natConfigurationsRequestSchema` | `src/models/nat-configurations-request.ts` |
| `ListAttachmentNatConfigurationsResponse` | `listAttachmentNatConfigurationsResponseSchema` | `src/models/list-attachment-nat-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAttachmentRoutingPolicyAssociations

- **Signature**: `listAttachmentRoutingPolicyAssociations(request: Operations.ListAttachmentRoutingPolicyAssociationsRequest, options?: RequestOptions): ApiPromise<ListAttachmentRoutingPolicyAssociationsResponse, Operations.ListAttachmentRoutingPolicyAssociationsError>`
- **Wire**: `GET /routing-policy-label/core-network/{CoreNetworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAttachmentRoutingPolicyAssociationsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.ListAttachmentRoutingPolicyAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAttachmentRoutingPolicyAssociationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `attachmentId` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAttachmentRoutingPolicyAssociationsResponse` | `listAttachmentRoutingPolicyAssociationsResponseSchema` | `src/models/list-attachment-routing-policy-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAttachments

- **Signature**: `listAttachments(request?: Operations.ListAttachmentsRequest, options?: RequestOptions): ApiPromise<ListAttachmentsResponse, Operations.ListAttachmentsError>`
- **Wire**: `GET /attachments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAttachmentsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.ListAttachmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAttachmentsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreNetworkId` | `query` | `string` | no |
| `attachmentType` | `query` | `AttachmentTypeListAttachments` | no |
| `edgeLocation` | `query` | `string` | no |
| `state` | `query` | `StateListAttachments` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttachmentTypeListAttachments` | `attachmentTypeListAttachmentsSchema` | `src/models/attachment-type-list-attachments.ts` |
| `StateListAttachments` | `stateListAttachmentsSchema` | `src/models/state-list-attachments.ts` |
| `ListAttachmentsResponse` | `listAttachmentsResponseSchema` | `src/models/list-attachments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCoreNetworkPolicyVersions

- **Signature**: `listCoreNetworkPolicyVersions(request: Operations.ListCoreNetworkPolicyVersionsRequest, options?: RequestOptions): ApiPromise<ListCoreNetworkPolicyVersionsResponse, Operations.ListCoreNetworkPolicyVersionsError>`
- **Wire**: `GET /core-networks/{CoreNetworkId}/core-network-policy-versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCoreNetworkPolicyVersionsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.ListCoreNetworkPolicyVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCoreNetworkPolicyVersionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCoreNetworkPolicyVersionsResponse` | `listCoreNetworkPolicyVersionsResponseSchema` | `src/models/list-core-network-policy-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCoreNetworkPrefixListAssociations

- **Signature**: `listCoreNetworkPrefixListAssociations(request: Operations.ListCoreNetworkPrefixListAssociationsRequest, options?: RequestOptions): ApiPromise<ListCoreNetworkPrefixListAssociationsResponse, Operations.ListCoreNetworkPrefixListAssociationsError>`
- **Wire**: `GET /prefix-list/core-network/{CoreNetworkId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCoreNetworkPrefixListAssociationsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.ListCoreNetworkPrefixListAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCoreNetworkPrefixListAssociationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `prefixListArn` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCoreNetworkPrefixListAssociationsResponse` | `listCoreNetworkPrefixListAssociationsResponseSchema` | `src/models/list-core-network-prefix-list-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCoreNetworkRoutingInformation

- **Signature**: `listCoreNetworkRoutingInformation(request: Operations.ListCoreNetworkRoutingInformationRequest, options?: RequestOptions): ApiPromise<ListCoreNetworkRoutingInformationResponse, Operations.ListCoreNetworkRoutingInformationError>`
- **Wire**: `POST /core-networks/{CoreNetworkId}/core-network-routing-information`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCoreNetworkRoutingInformationResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.ListCoreNetworkRoutingInformationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCoreNetworkRoutingInformationRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |
| `body` | `body` | — | `CoreNetworksCoreNetworkRoutingInformationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CoreNetworksCoreNetworkRoutingInformationRequest` | `coreNetworksCoreNetworkRoutingInformationRequestSchema` | `src/models/core-networks-core-network-routing-information-request.ts` |
| `ListCoreNetworkRoutingInformationResponse` | `listCoreNetworkRoutingInformationResponseSchema` | `src/models/list-core-network-routing-information-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listOrganizationServiceAccessStatus

- **Signature**: `listOrganizationServiceAccessStatus(request?: Operations.ListOrganizationServiceAccessStatusRequest, options?: RequestOptions): ApiPromise<ListOrganizationServiceAccessStatusResponse, ApiError>`
- **Wire**: `GET /organizations/service-access`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOrganizationServiceAccessStatusResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ListOrganizationServiceAccessStatusRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOrganizationServiceAccessStatusResponse` | `listOrganizationServiceAccessStatusResponseSchema` | `src/models/list-organization-service-access-status-response.ts` |

### listPeerings

- **Signature**: `listPeerings(request?: Operations.ListPeeringsRequest, options?: RequestOptions): ApiPromise<ListPeeringsResponse, Operations.ListPeeringsError>`
- **Wire**: `GET /peerings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPeeringsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.ListPeeringsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPeeringsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `coreNetworkId` | `query` | `string` | no |
| `peeringType` | `query` | `PeeringTypeListPeerings` | no |
| `edgeLocation` | `query` | `string` | no |
| `state` | `query` | `StateListPeerings` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PeeringTypeListPeerings` | `peeringTypeListPeeringsSchema` | `src/models/peering-type-list-peerings.ts` |
| `StateListPeerings` | `stateListPeeringsSchema` | `src/models/state-list-peerings.ts` |
| `ListPeeringsResponse` | `listPeeringsResponseSchema` | `src/models/list-peerings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putAttachmentRoutingPolicyLabel

- **Signature**: `putAttachmentRoutingPolicyLabel(request?: Operations.PutAttachmentRoutingPolicyLabelRequest, options?: RequestOptions): ApiPromise<PutAttachmentRoutingPolicyLabelResponse, Operations.PutAttachmentRoutingPolicyLabelError>`
- **Wire**: `POST /routing-policy-label`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutAttachmentRoutingPolicyLabelResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.PutAttachmentRoutingPolicyLabelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutAttachmentRoutingPolicyLabelRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RoutingPolicyLabelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RoutingPolicyLabelRequest` | `routingPolicyLabelRequestSchema` | `src/models/routing-policy-label-request.ts` |
| `PutAttachmentRoutingPolicyLabelResponse` | `putAttachmentRoutingPolicyLabelResponseSchema` | `src/models/put-attachment-routing-policy-label-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putCoreNetworkPolicy

- **Signature**: `putCoreNetworkPolicy(request: Operations.PutCoreNetworkPolicyRequest, options?: RequestOptions): ApiPromise<PutCoreNetworkPolicyResponse, Operations.PutCoreNetworkPolicyError>`
- **Wire**: `POST /core-networks/{CoreNetworkId}/core-network-policy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutCoreNetworkPolicyResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.PutCoreNetworkPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"coreNetworkPolicyException"` [400] `CoreNetworkPolicyException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutCoreNetworkPolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `body` | `body` | — | `CoreNetworksCoreNetworkPolicyRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CoreNetworksCoreNetworkPolicyRequest` | `coreNetworksCoreNetworkPolicyRequestSchema` | `src/models/core-networks-core-network-policy-request.ts` |
| `PutCoreNetworkPolicyResponse` | `putCoreNetworkPolicyResponseSchema` | `src/models/put-core-network-policy-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `CoreNetworkPolicyException` | `coreNetworkPolicyExceptionSchema` | `src/models/core-network-policy-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### rejectAttachment

- **Signature**: `rejectAttachment(request: Operations.RejectAttachmentRequest, options?: RequestOptions): ApiPromise<RejectAttachmentResponse, Operations.RejectAttachmentError>`
- **Wire**: `POST /attachments/{AttachmentId}/reject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RejectAttachmentResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.RejectAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RejectAttachmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RejectAttachmentResponse` | `rejectAttachmentResponseSchema` | `src/models/reject-attachment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### removeAttachmentRoutingPolicyLabel

- **Signature**: `removeAttachmentRoutingPolicyLabel(request: Operations.RemoveAttachmentRoutingPolicyLabelRequest, options?: RequestOptions): ApiPromise<RemoveAttachmentRoutingPolicyLabelResponse, Operations.RemoveAttachmentRoutingPolicyLabelError>`
- **Wire**: `DELETE /routing-policy-label/core-network/{CoreNetworkId}/attachment/{AttachmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveAttachmentRoutingPolicyLabelResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.RemoveAttachmentRoutingPolicyLabelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveAttachmentRoutingPolicyLabelRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveAttachmentRoutingPolicyLabelResponse` | `removeAttachmentRoutingPolicyLabelResponseSchema` | `src/models/remove-attachment-routing-policy-label-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### restoreCoreNetworkPolicyVersion

- **Signature**: `restoreCoreNetworkPolicyVersion(request: Operations.RestoreCoreNetworkPolicyVersionRequest, options?: RequestOptions): ApiPromise<RestoreCoreNetworkPolicyVersionResponse, Operations.RestoreCoreNetworkPolicyVersionError>`
- **Wire**: `POST /core-networks/{CoreNetworkId}/core-network-policy-versions/{PolicyVersionId}/restore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RestoreCoreNetworkPolicyVersionResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.RestoreCoreNetworkPolicyVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RestoreCoreNetworkPolicyVersionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `coreNetworkId` | `path` | `CoreNetworkId` | `string` | yes |
| `policyVersionId` | `path` | `PolicyVersionId` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestoreCoreNetworkPolicyVersionResponse` | `restoreCoreNetworkPolicyVersionResponseSchema` | `src/models/restore-core-network-policy-version-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startOrganizationServiceAccessUpdate

- **Signature**: `startOrganizationServiceAccessUpdate(request?: Operations.StartOrganizationServiceAccessUpdateRequest, options?: RequestOptions): ApiPromise<StartOrganizationServiceAccessUpdateResponse, Operations.StartOrganizationServiceAccessUpdateError>`
- **Wire**: `POST /organizations/service-access`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartOrganizationServiceAccessUpdateResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.StartOrganizationServiceAccessUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartOrganizationServiceAccessUpdateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OrganizationsServiceAccessRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrganizationsServiceAccessRequest` | `organizationsServiceAccessRequestSchema` | `src/models/organizations-service-access-request.ts` |
| `StartOrganizationServiceAccessUpdateResponse` | `startOrganizationServiceAccessUpdateResponseSchema` | `src/models/start-organization-service-access-update-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startRouteAnalysis

- **Signature**: `startRouteAnalysis(request: Operations.StartRouteAnalysisRequest, options?: RequestOptions): ApiPromise<StartRouteAnalysisResponse, Operations.StartRouteAnalysisError>`
- **Wire**: `POST /global-networks/{GlobalNetworkId}/route-analyses`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartRouteAnalysisResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.StartRouteAnalysisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartRouteAnalysisRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksRouteAnalysesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksRouteAnalysesRequest` | `globalNetworksRouteAnalysesRequestSchema` | `src/models/global-networks-route-analyses-request.ts` |
| `StartRouteAnalysisResponse` | `startRouteAnalysisResponseSchema` | `src/models/start-route-analysis-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAttachmentNatConfiguration

- **Signature**: `updateAttachmentNatConfiguration(request: Operations.UpdateAttachmentNatConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateAttachmentNatConfigurationResponse, Operations.UpdateAttachmentNatConfigurationError>`
- **Wire**: `PATCH /attachments/{AttachmentId}/nat-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAttachmentNatConfigurationResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.UpdateAttachmentNatConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAttachmentNatConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attachmentId` | `path` | `AttachmentId` | `string` | yes |
| `body` | `body` | — | `AttachmentsNatConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttachmentsNatConfigurationRequest` | `attachmentsNatConfigurationRequestSchema` | `src/models/attachments-nat-configuration-request.ts` |
| `UpdateAttachmentNatConfigurationResponse` | `updateAttachmentNatConfigurationResponseSchema` | `src/models/update-attachment-nat-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateNetworkResourceMetadata

- **Signature**: `updateNetworkResourceMetadata(request: Operations.UpdateNetworkResourceMetadataRequest, options?: RequestOptions): ApiPromise<UpdateNetworkResourceMetadataResponse, Operations.UpdateNetworkResourceMetadataError>`
- **Wire**: `PATCH /global-networks/{GlobalNetworkId}/network-resources/{ResourceArn}/metadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateNetworkResourceMetadataResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Operations.UpdateNetworkResourceMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateNetworkResourceMetadataRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksNetworkResourcesMetadataRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksNetworkResourcesMetadataRequest` | `globalNetworksNetworkResourcesMetadataRequestSchema` | `src/models/global-networks-network-resources-metadata-request.ts` |
| `UpdateNetworkResourceMetadataResponse` | `updateNetworkResourceMetadataResponseSchema` | `src/models/update-network-resource-metadata-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

