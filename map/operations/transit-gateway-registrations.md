<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransitGatewayRegistrations — operations

Accessor: `client.transitGatewayRegistrations` · Source: `src/resources/transit-gateway-registrations.ts` · 3 operations · Request and error types: namespace `TransitGatewayRegistrations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterTransitGateway

- **Signature**: `deregisterTransitGateway(request: TransitGatewayRegistrations.DeregisterTransitGatewayRequest, options?: RequestOptions): ApiPromise<DeregisterTransitGatewayResponse, TransitGatewayRegistrations.DeregisterTransitGatewayError>`
- **Wire**: `DELETE /global-networks/{GlobalNetworkId}/transit-gateway-registrations/{TransitGatewayArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeregisterTransitGatewayResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `TransitGatewayRegistrations.DeregisterTransitGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransitGatewayRegistrations.DeregisterTransitGatewayRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `transitGatewayArn` | `path` | `TransitGatewayArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeregisterTransitGatewayResponse` | `deregisterTransitGatewayResponseSchema` | `src/models/deregister-transit-gateway-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getTransitGatewayRegistrations

- **Signature**: `getTransitGatewayRegistrations(request: TransitGatewayRegistrations.GetTransitGatewayRegistrationsRequest, options?: RequestOptions): ApiPromise<GetTransitGatewayRegistrationsResponse, TransitGatewayRegistrations.GetTransitGatewayRegistrationsError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/transit-gateway-registrations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTransitGatewayRegistrationsResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `TransitGatewayRegistrations.GetTransitGatewayRegistrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransitGatewayRegistrations.GetTransitGatewayRegistrationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `transitGatewayArns` | `query` | — | `string[]` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTransitGatewayRegistrationsResponse` | `getTransitGatewayRegistrationsResponseSchema` | `src/models/get-transit-gateway-registrations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### registerTransitGateway

- **Signature**: `registerTransitGateway(request: TransitGatewayRegistrations.RegisterTransitGatewayRequest, options?: RequestOptions): ApiPromise<RegisterTransitGatewayResponse, TransitGatewayRegistrations.RegisterTransitGatewayError>`
- **Wire**: `POST /global-networks/{GlobalNetworkId}/transit-gateway-registrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RegisterTransitGatewayResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `TransitGatewayRegistrations.RegisterTransitGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransitGatewayRegistrations.RegisterTransitGatewayRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksTransitGatewayRegistrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksTransitGatewayRegistrationsRequest` | `globalNetworksTransitGatewayRegistrationsRequestSchema` | `src/models/global-networks-transit-gateway-registrations-request.ts` |
| `RegisterTransitGatewayResponse` | `registerTransitGatewayResponseSchema` | `src/models/register-transit-gateway-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

