<!-- Generated file — do not edit; regenerated with the SDK. -->

# Devices — operations

Accessor: `client.devices` · Source: `src/resources/devices.ts` · 4 operations · Request and error types: namespace `Devices`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloud-wan`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDevice

- **Signature**: `createDevice(request: Devices.CreateDeviceRequest, options?: RequestOptions): ApiPromise<CreateDeviceResponse, Devices.CreateDeviceError>`
- **Wire**: `POST /global-networks/{GlobalNetworkId}/devices`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDeviceResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Devices.CreateDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.CreateDeviceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksDevicesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksDevicesRequest` | `globalNetworksDevicesRequestSchema` | `src/models/global-networks-devices-request.ts` |
| `CreateDeviceResponse` | `createDeviceResponseSchema` | `src/models/create-device-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDevice

- **Signature**: `deleteDevice(request: Devices.DeleteDeviceRequest, options?: RequestOptions): ApiPromise<DeleteDeviceResponse, Devices.DeleteDeviceError>`
- **Wire**: `DELETE /global-networks/{GlobalNetworkId}/devices/{DeviceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDeviceResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Devices.DeleteDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.DeleteDeviceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `deviceId` | `path` | `DeviceId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDeviceResponse` | `deleteDeviceResponseSchema` | `src/models/delete-device-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDevices

- **Signature**: `getDevices(request: Devices.GetDevicesRequest, options?: RequestOptions): ApiPromise<GetDevicesResponse, Devices.GetDevicesError>`
- **Wire**: `GET /global-networks/{GlobalNetworkId}/devices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDevicesResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Devices.GetDevicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.GetDevicesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `deviceIds` | `query` | — | `string[]` | no |
| `siteId` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDevicesResponse` | `getDevicesResponseSchema` | `src/models/get-devices-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateDevice

- **Signature**: `updateDevice(request: Devices.UpdateDeviceRequest, options?: RequestOptions): ApiPromise<UpdateDeviceResponse, Devices.UpdateDeviceError>`
- **Wire**: `PATCH /global-networks/{GlobalNetworkId}/devices/{DeviceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDeviceResponse`
- **Error**: `AmazonCloudWanError` with `kind: "api"`, an instance of `Devices.UpdateDeviceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Devices.UpdateDeviceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `globalNetworkId` | `path` | `GlobalNetworkId` | `string` | yes |
| `deviceId` | `path` | `DeviceId` | `string` | yes |
| `body` | `body` | — | `GlobalNetworksDevicesRequestUpdateDevice` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GlobalNetworksDevicesRequestUpdateDevice` | `globalNetworksDevicesRequestUpdateDeviceSchema` | `src/models/global-networks-devices-request-update-device.ts` |
| `UpdateDeviceResponse` | `updateDeviceResponseSchema` | `src/models/update-device-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

