<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomerGatewayAssociations — operations

Accessor: `client.customerGatewayAssociations` · Source: `src/resources/customer-gateway-associations.ts` · 3 operations · Request and error types: namespace `CustomerGatewayAssociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateCustomerGateway

- **Signature**: `associateCustomerGateway(request: CustomerGatewayAssociations.AssociateCustomerGatewayRequest, options?: RequestOptions): ApiPromise<AssociateCustomerGatewayResponse, CustomerGatewayAssociations.AssociateCustomerGatewayError>`
- **Wire**: `POST /global-networks/{GlobalNetworkId}/customer-gateway-associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateCustomerGatewayResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `CustomerGatewayAssociations.AssociateCustomerGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomerGatewayAssociations.AssociateCustomerGatewayRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksCustomerGatewayAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksCustomerGatewayAssociationsRequest` | `globalNetworksCustomerGatewayAssociationsRequestSchema` | `src/models/global-networks-customer-gateway-associations-request.ts` |
| `AssociateCustomerGatewayResponse` | `associateCustomerGatewayResponseSchema` | `src/models/associate-customer-gateway-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disassociateCustomerGateway

- **Signature**: `disassociateCustomerGateway(request: CustomerGatewayAssociations.DisassociateCustomerGatewayRequest, options?: RequestOptions): ApiPromise<DisassociateCustomerGatewayResponse, CustomerGatewayAssociations.DisassociateCustomerGatewayError>`
- **Wire**: `DELETE /global-networks/{GlobalNetworkId}/customer-gateway-associations/{CustomerGatewayArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateCustomerGatewayResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `CustomerGatewayAssociations.DisassociateCustomerGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomerGatewayAssociations.DisassociateCustomerGatewayRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `customerGatewayArn` | `path` | `CustomerGatewayArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateCustomerGatewayResponse` | `disassociateCustomerGatewayResponseSchema` | `src/models/disassociate-customer-gateway-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCustomerGatewayAssociations

- **Signature**: `getCustomerGatewayAssociations(request: CustomerGatewayAssociations.GetCustomerGatewayAssociationsRequest, options?: RequestOptions): ApiPromise<GetCustomerGatewayAssociationsResponse, CustomerGatewayAssociations.GetCustomerGatewayAssociationsError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/customer-gateway-associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCustomerGatewayAssociationsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `CustomerGatewayAssociations.GetCustomerGatewayAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomerGatewayAssociations.GetCustomerGatewayAssociationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `customerGatewayArns` | `query` | — | `string[]` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCustomerGatewayAssociationsResponse` | `getCustomerGatewayAssociationsResponseSchema` | `src/models/get-customer-gateway-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

