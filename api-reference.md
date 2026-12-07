# Reference

> Source: [AmazonCloudWanClient](src/client.ts)

## ConnectPeerAssociations

> Source: [ConnectPeerAssociations](src/resources/connect-peer-associations.ts)

<details>
<summary><code>associateConnectPeer(request: ConnectPeerAssociations.AssociateConnectPeerRequest, options?: RequestOptions): ApiPromise&lt;AssociateConnectPeerResponse, ConnectPeerAssociations.AssociateConnectPeerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a core network Connect peer with a device and optionally, with a link. If you specify a link, it must be associated with the specified device. You can only associate core network Connect peers that have been created on a core network Connect attachment on a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectPeerAssociations.associateConnectPeer({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type AssociateConnectPeerResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectPeerAssociations.AssociateConnectPeerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectPeerAssociations
  .associateConnectPeer({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateConnectPeerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of your global network. |
| <code>body?</code> | <code>[GlobalNetworksConnectPeerAssociationsRequest](src/models/global-networks-connect-peer-associations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectPeerAssociations.associateConnectPeer(request)`

- **OnSuccess**: <code>[AssociateConnectPeerResponse](src/models/associate-connect-peer-response.ts)</code>
- **OnError**: throws <code>[ConnectPeerAssociations.AssociateConnectPeerError](src/resources/connect-peer-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectPeerAssociations.associateConnectPeer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateConnectPeerResponse, ConnectPeerAssociations.AssociateConnectPeerError&gt;</code>, with `result.value` of type <code>[AssociateConnectPeerResponse](src/models/associate-connect-peer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateConnectPeer(request: ConnectPeerAssociations.DisassociateConnectPeerRequest, options?: RequestOptions): ApiPromise&lt;DisassociateConnectPeerResponse, ConnectPeerAssociations.DisassociateConnectPeerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a core network Connect peer from a device and a link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectPeerAssociations.disassociateConnectPeer({
    globalNetworkId: "some example string",
    connectPeerId: "some example string",
  });
  // TODO: Handle 'response' of type DisassociateConnectPeerResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectPeerAssociations.DisassociateConnectPeerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectPeerAssociations
  .disassociateConnectPeer({ globalNetworkId: "some example string", connectPeerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateConnectPeerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>connectPeerId</code> | <code>string</code> | The ID of the Connect peer to disassociate from a device. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectPeerAssociations.disassociateConnectPeer(request)`

- **OnSuccess**: <code>[DisassociateConnectPeerResponse](src/models/disassociate-connect-peer-response.ts)</code>
- **OnError**: throws <code>[ConnectPeerAssociations.DisassociateConnectPeerError](src/resources/connect-peer-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectPeerAssociations.disassociateConnectPeer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateConnectPeerResponse, ConnectPeerAssociations.DisassociateConnectPeerError&gt;</code>, with `result.value` of type <code>[DisassociateConnectPeerResponse](src/models/disassociate-connect-peer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnectPeerAssociations(request: ConnectPeerAssociations.GetConnectPeerAssociationsRequest, options?: RequestOptions): ApiPromise&lt;GetConnectPeerAssociationsResponse, ConnectPeerAssociations.GetConnectPeerAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a core network Connect peer associations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectPeerAssociations.getConnectPeerAssociations({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type GetConnectPeerAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectPeerAssociations.GetConnectPeerAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectPeerAssociations
  .getConnectPeerAssociations({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectPeerAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>connectPeerIds?</code> | <code>string[]</code> | The IDs of the Connect peers. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectPeerAssociations.getConnectPeerAssociations(request)`

- **OnSuccess**: <code>[GetConnectPeerAssociationsResponse](src/models/get-connect-peer-associations-response.ts)</code>
- **OnError**: throws <code>[ConnectPeerAssociations.GetConnectPeerAssociationsError](src/resources/connect-peer-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectPeerAssociations.getConnectPeerAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectPeerAssociationsResponse, ConnectPeerAssociations.GetConnectPeerAssociationsError&gt;</code>, with `result.value` of type <code>[GetConnectPeerAssociationsResponse](src/models/get-connect-peer-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ConnectPeers

> Source: [ConnectPeers](src/resources/connect-peers.ts)

<details>
<summary><code>createConnectPeer(request?: ConnectPeers.CreateConnectPeerRequest, options?: RequestOptions): ApiPromise&lt;CreateConnectPeerResponse, ConnectPeers.CreateConnectPeerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a core network Connect peer for a specified core network connect attachment between a core network and an appliance. The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectPeers.createConnectPeer();
  // TODO: Handle 'response' of type CreateConnectPeerResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectPeers.CreateConnectPeerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectPeers.createConnectPeer().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConnectPeerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectPeersRequest](src/models/connect-peers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectPeers.createConnectPeer(request)`

- **OnSuccess**: <code>[CreateConnectPeerResponse](src/models/create-connect-peer-response.ts)</code>
- **OnError**: throws <code>[ConnectPeers.CreateConnectPeerError](src/resources/connect-peers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectPeers.createConnectPeer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConnectPeerResponse, ConnectPeers.CreateConnectPeerError&gt;</code>, with `result.value` of type <code>[CreateConnectPeerResponse](src/models/create-connect-peer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnectPeer(request: ConnectPeers.DeleteConnectPeerRequest, options?: RequestOptions): ApiPromise&lt;DeleteConnectPeerResponse, ConnectPeers.DeleteConnectPeerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Connect peer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectPeers.deleteConnectPeer({ connectPeerId: "some example string" });
  // TODO: Handle 'response' of type DeleteConnectPeerResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectPeers.DeleteConnectPeerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectPeers
  .deleteConnectPeer({ connectPeerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteConnectPeerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectPeerId</code> | <code>string</code> | The ID of the deleted Connect peer. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectPeers.deleteConnectPeer(request)`

- **OnSuccess**: <code>[DeleteConnectPeerResponse](src/models/delete-connect-peer-response.ts)</code>
- **OnError**: throws <code>[ConnectPeers.DeleteConnectPeerError](src/resources/connect-peers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectPeers.deleteConnectPeer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteConnectPeerResponse, ConnectPeers.DeleteConnectPeerError&gt;</code>, with `result.value` of type <code>[DeleteConnectPeerResponse](src/models/delete-connect-peer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnectPeer(request: ConnectPeers.GetConnectPeerRequest, options?: RequestOptions): ApiPromise&lt;GetConnectPeerResponse, ConnectPeers.GetConnectPeerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a core network Connect peer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectPeers.getConnectPeer({ connectPeerId: "some example string" });
  // TODO: Handle 'response' of type GetConnectPeerResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectPeers.GetConnectPeerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectPeers
  .getConnectPeer({ connectPeerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectPeerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectPeerId</code> | <code>string</code> | The ID of the Connect peer. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectPeers.getConnectPeer(request)`

- **OnSuccess**: <code>[GetConnectPeerResponse](src/models/get-connect-peer-response.ts)</code>
- **OnError**: throws <code>[ConnectPeers.GetConnectPeerError](src/resources/connect-peers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectPeers.getConnectPeer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectPeerResponse, ConnectPeers.GetConnectPeerError&gt;</code>, with `result.value` of type <code>[GetConnectPeerResponse](src/models/get-connect-peer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnectPeers(request?: ConnectPeers.ListConnectPeersRequest, options?: RequestOptions): ApiPromise&lt;ListConnectPeersResponse, ConnectPeers.ListConnectPeersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of core network Connect peers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectPeers.listConnectPeers();
  // TODO: Handle 'response' of type ListConnectPeersResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectPeers.ListConnectPeersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectPeers.listConnectPeers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConnectPeersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId?</code> | <code>string</code> | The ID of a core network. |
| <code>connectAttachmentId?</code> | <code>string</code> | The ID of the attachment. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectPeers.listConnectPeers(request)`

- **OnSuccess**: <code>[ListConnectPeersResponse](src/models/list-connect-peers-response.ts)</code>
- **OnError**: throws <code>[ConnectPeers.ListConnectPeersError](src/resources/connect-peers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectPeers.listConnectPeers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConnectPeersResponse, ConnectPeers.ListConnectPeersError&gt;</code>, with `result.value` of type <code>[ListConnectPeersResponse](src/models/list-connect-peers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Connections

> Source: [Connections](src/resources/connections.ts)

<details>
<summary><code>createConnection(request: Connections.CreateConnectionRequest, options?: RequestOptions): ApiPromise&lt;CreateConnectionResponse, Connections.CreateConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a connection between two devices. The devices can be a physical or virtual appliance that connects to a third-party appliance in a VPC, or a physical appliance that connects to another physical appliance in an on-premises network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.createConnection({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type CreateConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Connections.CreateConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .createConnection({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksConnectionsRequest](src/models/global-networks-connections-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.createConnection(request)`

- **OnSuccess**: <code>[CreateConnectionResponse](src/models/create-connection-response.ts)</code>
- **OnError**: throws <code>[Connections.CreateConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.createConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConnectionResponse, Connections.CreateConnectionError&gt;</code>, with `result.value` of type <code>[CreateConnectionResponse](src/models/create-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnection(request: Connections.DeleteConnectionRequest, options?: RequestOptions): ApiPromise&lt;DeleteConnectionResponse, Connections.DeleteConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified connection in your global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.deleteConnection({
    globalNetworkId: "some example string",
    connectionId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Connections.DeleteConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .deleteConnection({ globalNetworkId: "some example string", connectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>connectionId</code> | <code>string</code> | The ID of the connection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.deleteConnection(request)`

- **OnSuccess**: <code>[DeleteConnectionResponse](src/models/delete-connection-response.ts)</code>
- **OnError**: throws <code>[Connections.DeleteConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.deleteConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteConnectionResponse, Connections.DeleteConnectionError&gt;</code>, with `result.value` of type <code>[DeleteConnectionResponse](src/models/delete-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnections(request: Connections.GetConnectionsRequest, options?: RequestOptions): ApiPromise&lt;GetConnectionsResponse, Connections.GetConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about one or more of your connections in a global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.getConnections({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type GetConnectionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Connections.GetConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .getConnections({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>connectionIds?</code> | <code>string[]</code> | One or more connection IDs. |
| <code>deviceId?</code> | <code>string</code> | The ID of the device. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.getConnections(request)`

- **OnSuccess**: <code>[GetConnectionsResponse](src/models/get-connections-response.ts)</code>
- **OnError**: throws <code>[Connections.GetConnectionsError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.getConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectionsResponse, Connections.GetConnectionsError&gt;</code>, with `result.value` of type <code>[GetConnectionsResponse](src/models/get-connections-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnection(request: Connections.UpdateConnectionRequest, options?: RequestOptions): ApiPromise&lt;UpdateConnectionResponse, Connections.UpdateConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the information for an existing connection. To remove information for any of the parameters, specify an empty string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.updateConnection({
    globalNetworkId: "some example string",
    connectionId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Connections.UpdateConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections
  .updateConnection({ globalNetworkId: "some example string", connectionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>connectionId</code> | <code>string</code> | The ID of the connection. |
| <code>body?</code> | <code>[GlobalNetworksConnectionsRequestUpdateConnection](src/models/global-networks-connections-request-update-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.updateConnection(request)`

- **OnSuccess**: <code>[UpdateConnectionResponse](src/models/update-connection-response.ts)</code>
- **OnError**: throws <code>[Connections.UpdateConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.updateConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConnectionResponse, Connections.UpdateConnectionError&gt;</code>, with `result.value` of type <code>[UpdateConnectionResponse](src/models/update-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CoreNetworks

> Source: [CoreNetworks](src/resources/core-networks.ts)

<details>
<summary><code>createCoreNetwork(request?: CoreNetworks.CreateCoreNetworkRequest, options?: RequestOptions): ApiPromise&lt;CreateCoreNetworkResponse, CoreNetworks.CreateCoreNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a core network as part of your global network, and optionally, with a core network policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coreNetworks.createCoreNetwork();
  // TODO: Handle 'response' of type CreateCoreNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type CoreNetworks.CreateCoreNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coreNetworks.createCoreNetwork().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCoreNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CoreNetworksRequest](src/models/core-networks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coreNetworks.createCoreNetwork(request)`

- **OnSuccess**: <code>[CreateCoreNetworkResponse](src/models/create-core-network-response.ts)</code>
- **OnError**: throws <code>[CoreNetworks.CreateCoreNetworkError](src/resources/core-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coreNetworks.createCoreNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCoreNetworkResponse, CoreNetworks.CreateCoreNetworkError&gt;</code>, with `result.value` of type <code>[CreateCoreNetworkResponse](src/models/create-core-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCoreNetwork(request: CoreNetworks.DeleteCoreNetworkRequest, options?: RequestOptions): ApiPromise&lt;DeleteCoreNetworkResponse, CoreNetworks.DeleteCoreNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a core network along with all core network policies. This can only be done if there are no attachments on a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coreNetworks.deleteCoreNetwork({ coreNetworkId: "some example string" });
  // TODO: Handle 'response' of type DeleteCoreNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type CoreNetworks.DeleteCoreNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coreNetworks
  .deleteCoreNetwork({ coreNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteCoreNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The network ID of the deleted core network. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coreNetworks.deleteCoreNetwork(request)`

- **OnSuccess**: <code>[DeleteCoreNetworkResponse](src/models/delete-core-network-response.ts)</code>
- **OnError**: throws <code>[CoreNetworks.DeleteCoreNetworkError](src/resources/core-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coreNetworks.deleteCoreNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteCoreNetworkResponse, CoreNetworks.DeleteCoreNetworkError&gt;</code>, with `result.value` of type <code>[DeleteCoreNetworkResponse](src/models/delete-core-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCoreNetworkPrefixListAssociation(request: CoreNetworks.DeleteCoreNetworkPrefixListAssociationRequest, options?: RequestOptions): ApiPromise&lt;DeleteCoreNetworkPrefixListAssociationResponse, CoreNetworks.DeleteCoreNetworkPrefixListAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an association between a core network and a prefix list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coreNetworks.deleteCoreNetworkPrefixListAssociation({
    coreNetworkId: "some example string",
    prefixListArn: "some example string",
  });
  // TODO: Handle 'response' of type DeleteCoreNetworkPrefixListAssociationResponse
} catch (err) {
  // TODO: Handle 'err' of type CoreNetworks.DeleteCoreNetworkPrefixListAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coreNetworks
  .deleteCoreNetworkPrefixListAssociation({
    coreNetworkId: "some example string",
    prefixListArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteCoreNetworkPrefixListAssociationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of the core network from which to delete the prefix list association. |
| <code>prefixListArn</code> | <code>string</code> | The ARN of the prefix list to disassociate from the core network. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coreNetworks.deleteCoreNetworkPrefixListAssociation(request)`

- **OnSuccess**: <code>[DeleteCoreNetworkPrefixListAssociationResponse](src/models/delete-core-network-prefix-list-association-response.ts)</code>
- **OnError**: throws <code>[CoreNetworks.DeleteCoreNetworkPrefixListAssociationError](src/resources/core-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coreNetworks.deleteCoreNetworkPrefixListAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteCoreNetworkPrefixListAssociationResponse, CoreNetworks.DeleteCoreNetworkPrefixListAssociationError&gt;</code>, with `result.value` of type <code>[DeleteCoreNetworkPrefixListAssociationResponse](src/models/delete-core-network-prefix-list-association-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCoreNetwork(request: CoreNetworks.GetCoreNetworkRequest, options?: RequestOptions): ApiPromise&lt;GetCoreNetworkResponse, CoreNetworks.GetCoreNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the LIVE policy for a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coreNetworks.getCoreNetwork({ coreNetworkId: "some example string" });
  // TODO: Handle 'response' of type GetCoreNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type CoreNetworks.GetCoreNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coreNetworks
  .getCoreNetwork({ coreNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCoreNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coreNetworks.getCoreNetwork(request)`

- **OnSuccess**: <code>[GetCoreNetworkResponse](src/models/get-core-network-response.ts)</code>
- **OnError**: throws <code>[CoreNetworks.GetCoreNetworkError](src/resources/core-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coreNetworks.getCoreNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCoreNetworkResponse, CoreNetworks.GetCoreNetworkError&gt;</code>, with `result.value` of type <code>[GetCoreNetworkResponse](src/models/get-core-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoreNetworks(request?: CoreNetworks.ListCoreNetworksRequest, options?: RequestOptions): ApiPromise&lt;ListCoreNetworksResponse, CoreNetworks.ListCoreNetworksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of owned and shared core networks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coreNetworks.listCoreNetworks();
  // TODO: Handle 'response' of type ListCoreNetworksResponse
} catch (err) {
  // TODO: Handle 'err' of type CoreNetworks.ListCoreNetworksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coreNetworks.listCoreNetworks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoreNetworksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coreNetworks.listCoreNetworks(request)`

- **OnSuccess**: <code>[ListCoreNetworksResponse](src/models/list-core-networks-response.ts)</code>
- **OnError**: throws <code>[CoreNetworks.ListCoreNetworksError](src/resources/core-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coreNetworks.listCoreNetworks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoreNetworksResponse, CoreNetworks.ListCoreNetworksError&gt;</code>, with `result.value` of type <code>[ListCoreNetworksResponse](src/models/list-core-networks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCoreNetwork(request: CoreNetworks.UpdateCoreNetworkRequest, options?: RequestOptions): ApiPromise&lt;UpdateCoreNetworkResponse, CoreNetworks.UpdateCoreNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the description of a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coreNetworks.updateCoreNetwork({ coreNetworkId: "some example string" });
  // TODO: Handle 'response' of type UpdateCoreNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type CoreNetworks.UpdateCoreNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coreNetworks
  .updateCoreNetwork({ coreNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCoreNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network. |
| <code>body?</code> | <code>[CoreNetworksRequestUpdateCoreNetwork](src/models/core-networks-request-update-core-network.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coreNetworks.updateCoreNetwork(request)`

- **OnSuccess**: <code>[UpdateCoreNetworkResponse](src/models/update-core-network-response.ts)</code>
- **OnError**: throws <code>[CoreNetworks.UpdateCoreNetworkError](src/resources/core-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coreNetworks.updateCoreNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCoreNetworkResponse, CoreNetworks.UpdateCoreNetworkError&gt;</code>, with `result.value` of type <code>[UpdateCoreNetworkResponse](src/models/update-core-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomerGatewayAssociations

> Source: [CustomerGatewayAssociations](src/resources/customer-gateway-associations.ts)

<details>
<summary><code>associateCustomerGateway(request: CustomerGatewayAssociations.AssociateCustomerGatewayRequest, options?: RequestOptions): ApiPromise&lt;AssociateCustomerGatewayResponse, CustomerGatewayAssociations.AssociateCustomerGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a customer gateway with a device and optionally, with a link. If you specify a link, it must be associated with the specified device. You can only associate customer gateways that are connected to a VPN attachment on a transit gateway or core network registered in your global network. When you register a transit gateway or core network, customer gateways that are connected to the transit gateway are automatically included in the global network. To list customer gateways that are connected to a transit gateway, use the DescribeVpnConnections EC2 API and filter by transit-gateway-id. You cannot associate a customer gateway with more than one device and link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customerGatewayAssociations.associateCustomerGateway({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type AssociateCustomerGatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomerGatewayAssociations.AssociateCustomerGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customerGatewayAssociations
  .associateCustomerGateway({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateCustomerGatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksCustomerGatewayAssociationsRequest](src/models/global-networks-customer-gateway-associations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customerGatewayAssociations.associateCustomerGateway(request)`

- **OnSuccess**: <code>[AssociateCustomerGatewayResponse](src/models/associate-customer-gateway-response.ts)</code>
- **OnError**: throws <code>[CustomerGatewayAssociations.AssociateCustomerGatewayError](src/resources/customer-gateway-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customerGatewayAssociations.associateCustomerGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateCustomerGatewayResponse, CustomerGatewayAssociations.AssociateCustomerGatewayError&gt;</code>, with `result.value` of type <code>[AssociateCustomerGatewayResponse](src/models/associate-customer-gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateCustomerGateway(request: CustomerGatewayAssociations.DisassociateCustomerGatewayRequest, options?: RequestOptions): ApiPromise&lt;DisassociateCustomerGatewayResponse, CustomerGatewayAssociations.DisassociateCustomerGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a customer gateway from a device and a link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customerGatewayAssociations.disassociateCustomerGateway({
    globalNetworkId: "some example string",
    customerGatewayArn: "some example string",
  });
  // TODO: Handle 'response' of type DisassociateCustomerGatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomerGatewayAssociations.DisassociateCustomerGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customerGatewayAssociations
  .disassociateCustomerGateway({
    globalNetworkId: "some example string",
    customerGatewayArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateCustomerGatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>customerGatewayArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the customer gateway. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customerGatewayAssociations.disassociateCustomerGateway(request)`

- **OnSuccess**: <code>[DisassociateCustomerGatewayResponse](src/models/disassociate-customer-gateway-response.ts)</code>
- **OnError**: throws <code>[CustomerGatewayAssociations.DisassociateCustomerGatewayError](src/resources/customer-gateway-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customerGatewayAssociations.disassociateCustomerGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateCustomerGatewayResponse, CustomerGatewayAssociations.DisassociateCustomerGatewayError&gt;</code>, with `result.value` of type <code>[DisassociateCustomerGatewayResponse](src/models/disassociate-customer-gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCustomerGatewayAssociations(request: CustomerGatewayAssociations.GetCustomerGatewayAssociationsRequest, options?: RequestOptions): ApiPromise&lt;GetCustomerGatewayAssociationsResponse, CustomerGatewayAssociations.GetCustomerGatewayAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the association information for customer gateways that are associated with devices and links in your global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customerGatewayAssociations.getCustomerGatewayAssociations({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type GetCustomerGatewayAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomerGatewayAssociations.GetCustomerGatewayAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customerGatewayAssociations
  .getCustomerGatewayAssociations({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCustomerGatewayAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>customerGatewayArns?</code> | <code>string[]</code> | One or more customer gateway Amazon Resource Names (ARNs). The maximum is 10. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customerGatewayAssociations.getCustomerGatewayAssociations(request)`

- **OnSuccess**: <code>[GetCustomerGatewayAssociationsResponse](src/models/get-customer-gateway-associations-response.ts)</code>
- **OnError**: throws <code>[CustomerGatewayAssociations.GetCustomerGatewayAssociationsError](src/resources/customer-gateway-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customerGatewayAssociations.getCustomerGatewayAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCustomerGatewayAssociationsResponse, CustomerGatewayAssociations.GetCustomerGatewayAssociationsError&gt;</code>, with `result.value` of type <code>[GetCustomerGatewayAssociationsResponse](src/models/get-customer-gateway-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Devices

> Source: [Devices](src/resources/devices.ts)

<details>
<summary><code>createDevice(request: Devices.CreateDeviceRequest, options?: RequestOptions): ApiPromise&lt;CreateDeviceResponse, Devices.CreateDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new device in a global network. If you specify both a site ID and a location, the location of the site is used for visualization in the Network Manager console.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devices.createDevice({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type CreateDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Devices.CreateDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices.createDevice({ globalNetworkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksDevicesRequest](src/models/global-networks-devices-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.createDevice(request)`

- **OnSuccess**: <code>[CreateDeviceResponse](src/models/create-device-response.ts)</code>
- **OnError**: throws <code>[Devices.CreateDeviceError](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.createDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDeviceResponse, Devices.CreateDeviceError&gt;</code>, with `result.value` of type <code>[CreateDeviceResponse](src/models/create-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDevice(request: Devices.DeleteDeviceRequest, options?: RequestOptions): ApiPromise&lt;DeleteDeviceResponse, Devices.DeleteDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing device. You must first disassociate the device from any links and customer gateways.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devices.deleteDevice({
    globalNetworkId: "some example string",
    deviceId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Devices.DeleteDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices
  .deleteDevice({ globalNetworkId: "some example string", deviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>deviceId</code> | <code>string</code> | The ID of the device. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.deleteDevice(request)`

- **OnSuccess**: <code>[DeleteDeviceResponse](src/models/delete-device-response.ts)</code>
- **OnError**: throws <code>[Devices.DeleteDeviceError](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.deleteDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDeviceResponse, Devices.DeleteDeviceError&gt;</code>, with `result.value` of type <code>[DeleteDeviceResponse](src/models/delete-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDevices(request: Devices.GetDevicesRequest, options?: RequestOptions): ApiPromise&lt;GetDevicesResponse, Devices.GetDevicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about one or more of your devices in a global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devices.getDevices({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type GetDevicesResponse
} catch (err) {
  // TODO: Handle 'err' of type Devices.GetDevicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices.getDevices({ globalNetworkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDevicesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>deviceIds?</code> | <code>string[]</code> | One or more device IDs. The maximum is 10. |
| <code>siteId?</code> | <code>string</code> | The ID of the site. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.getDevices(request)`

- **OnSuccess**: <code>[GetDevicesResponse](src/models/get-devices-response.ts)</code>
- **OnError**: throws <code>[Devices.GetDevicesError](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.getDevices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDevicesResponse, Devices.GetDevicesError&gt;</code>, with `result.value` of type <code>[GetDevicesResponse](src/models/get-devices-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDevice(request: Devices.UpdateDeviceRequest, options?: RequestOptions): ApiPromise&lt;UpdateDeviceResponse, Devices.UpdateDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the details for an existing device. To remove information for any of the parameters, specify an empty string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.devices.updateDevice({
    globalNetworkId: "some example string",
    deviceId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Devices.UpdateDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.devices
  .updateDevice({ globalNetworkId: "some example string", deviceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>deviceId</code> | <code>string</code> | The ID of the device. |
| <code>body?</code> | <code>[GlobalNetworksDevicesRequestUpdateDevice](src/models/global-networks-devices-request-update-device.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.devices.updateDevice(request)`

- **OnSuccess**: <code>[UpdateDeviceResponse](src/models/update-device-response.ts)</code>
- **OnError**: throws <code>[Devices.UpdateDeviceError](src/resources/devices.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.devices.updateDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDeviceResponse, Devices.UpdateDeviceError&gt;</code>, with `result.value` of type <code>[UpdateDeviceResponse](src/models/update-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DirectConnectGatewayAttachments

> Source: [DirectConnectGatewayAttachments](src/resources/direct-connect-gateway-attachments.ts)

<details>
<summary><code>createDirectConnectGatewayAttachment(request?: DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentRequest, options?: RequestOptions): ApiPromise&lt;CreateDirectConnectGatewayAttachmentResponse, DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon Web Services Direct Connect gateway attachment

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.directConnectGatewayAttachments.createDirectConnectGatewayAttachment();
  // TODO: Handle 'response' of type CreateDirectConnectGatewayAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.directConnectGatewayAttachments
  .createDirectConnectGatewayAttachment()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDirectConnectGatewayAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DirectConnectGatewayAttachmentsRequest](src/models/direct-connect-gateway-attachments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.directConnectGatewayAttachments.createDirectConnectGatewayAttachment(request)`

- **OnSuccess**: <code>[CreateDirectConnectGatewayAttachmentResponse](src/models/create-direct-connect-gateway-attachment-response.ts)</code>
- **OnError**: throws <code>[DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentError](src/resources/direct-connect-gateway-attachments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.directConnectGatewayAttachments.createDirectConnectGatewayAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDirectConnectGatewayAttachmentResponse, DirectConnectGatewayAttachments.CreateDirectConnectGatewayAttachmentError&gt;</code>, with `result.value` of type <code>[CreateDirectConnectGatewayAttachmentResponse](src/models/create-direct-connect-gateway-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDirectConnectGatewayAttachment(request: DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentRequest, options?: RequestOptions): ApiPromise&lt;GetDirectConnectGatewayAttachmentResponse, DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific Amazon Web Services Direct Connect gateway attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.directConnectGatewayAttachments.getDirectConnectGatewayAttachment({
    attachmentId: "some example string",
  });
  // TODO: Handle 'response' of type GetDirectConnectGatewayAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.directConnectGatewayAttachments
  .getDirectConnectGatewayAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDirectConnectGatewayAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the Direct Connect gateway attachment that you want to see details about. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.directConnectGatewayAttachments.getDirectConnectGatewayAttachment(request)`

- **OnSuccess**: <code>[GetDirectConnectGatewayAttachmentResponse](src/models/get-direct-connect-gateway-attachment-response.ts)</code>
- **OnError**: throws <code>[DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentError](src/resources/direct-connect-gateway-attachments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.directConnectGatewayAttachments.getDirectConnectGatewayAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDirectConnectGatewayAttachmentResponse, DirectConnectGatewayAttachments.GetDirectConnectGatewayAttachmentError&gt;</code>, with `result.value` of type <code>[GetDirectConnectGatewayAttachmentResponse](src/models/get-direct-connect-gateway-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDirectConnectGatewayAttachment(request: DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentRequest, options?: RequestOptions): ApiPromise&lt;UpdateDirectConnectGatewayAttachmentResponse, DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the edge locations associated with an Amazon Web Services Direct Connect gateway attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.directConnectGatewayAttachments.updateDirectConnectGatewayAttachment({
    attachmentId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateDirectConnectGatewayAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.directConnectGatewayAttachments
  .updateDirectConnectGatewayAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDirectConnectGatewayAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the Direct Connect gateway attachment for the updated edge locations. |
| <code>body?</code> | <code>[DirectConnectGatewayAttachmentsRequestUpdateDirectConnectGatewayAttachment](src/models/direct-connect-gateway-attachments-request-update-direct-connect-gateway-attachment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.directConnectGatewayAttachments.updateDirectConnectGatewayAttachment(request)`

- **OnSuccess**: <code>[UpdateDirectConnectGatewayAttachmentResponse](src/models/update-direct-connect-gateway-attachment-response.ts)</code>
- **OnError**: throws <code>[DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentError](src/resources/direct-connect-gateway-attachments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.directConnectGatewayAttachments.updateDirectConnectGatewayAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDirectConnectGatewayAttachmentResponse, DirectConnectGatewayAttachments.UpdateDirectConnectGatewayAttachmentError&gt;</code>, with `result.value` of type <code>[UpdateDirectConnectGatewayAttachmentResponse](src/models/update-direct-connect-gateway-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GlobalNetworks

> Source: [GlobalNetworks](src/resources/global-networks.ts)

<details>
<summary><code>createGlobalNetwork(request?: GlobalNetworks.CreateGlobalNetworkRequest, options?: RequestOptions): ApiPromise&lt;CreateGlobalNetworkResponse, GlobalNetworks.CreateGlobalNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new, empty global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.globalNetworks.createGlobalNetwork();
  // TODO: Handle 'response' of type CreateGlobalNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type GlobalNetworks.CreateGlobalNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalNetworks.createGlobalNetwork().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGlobalNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GlobalNetworksRequest](src/models/global-networks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalNetworks.createGlobalNetwork(request)`

- **OnSuccess**: <code>[CreateGlobalNetworkResponse](src/models/create-global-network-response.ts)</code>
- **OnError**: throws <code>[GlobalNetworks.CreateGlobalNetworkError](src/resources/global-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalNetworks.createGlobalNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGlobalNetworkResponse, GlobalNetworks.CreateGlobalNetworkError&gt;</code>, with `result.value` of type <code>[CreateGlobalNetworkResponse](src/models/create-global-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGlobalNetwork(request: GlobalNetworks.DeleteGlobalNetworkRequest, options?: RequestOptions): ApiPromise&lt;DeleteGlobalNetworkResponse, GlobalNetworks.DeleteGlobalNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing global network. You must first delete all global network objects (devices, links, and sites), deregister all transit gateways, and delete any core networks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.globalNetworks.deleteGlobalNetwork({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteGlobalNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type GlobalNetworks.DeleteGlobalNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalNetworks
  .deleteGlobalNetwork({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteGlobalNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalNetworks.deleteGlobalNetwork(request)`

- **OnSuccess**: <code>[DeleteGlobalNetworkResponse](src/models/delete-global-network-response.ts)</code>
- **OnError**: throws <code>[GlobalNetworks.DeleteGlobalNetworkError](src/resources/global-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalNetworks.deleteGlobalNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteGlobalNetworkResponse, GlobalNetworks.DeleteGlobalNetworkError&gt;</code>, with `result.value` of type <code>[DeleteGlobalNetworkResponse](src/models/delete-global-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGlobalNetworks(request?: GlobalNetworks.DescribeGlobalNetworksRequest, options?: RequestOptions): ApiPromise&lt;DescribeGlobalNetworksResponse, GlobalNetworks.DescribeGlobalNetworksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more global networks. By default, all global networks are described. To describe the objects in your global network, you must use the appropriate Get* action. For example, to list the transit gateways in your global network, use GetTransitGatewayRegistrations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.globalNetworks.describeGlobalNetworks();
  // TODO: Handle 'response' of type DescribeGlobalNetworksResponse
} catch (err) {
  // TODO: Handle 'err' of type GlobalNetworks.DescribeGlobalNetworksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalNetworks.describeGlobalNetworks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeGlobalNetworksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkIds?</code> | <code>string[]</code> | The IDs of one or more global networks. The maximum is 10. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalNetworks.describeGlobalNetworks(request)`

- **OnSuccess**: <code>[DescribeGlobalNetworksResponse](src/models/describe-global-networks-response.ts)</code>
- **OnError**: throws <code>[GlobalNetworks.DescribeGlobalNetworksError](src/resources/global-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalNetworks.describeGlobalNetworks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeGlobalNetworksResponse, GlobalNetworks.DescribeGlobalNetworksError&gt;</code>, with `result.value` of type <code>[DescribeGlobalNetworksResponse](src/models/describe-global-networks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGlobalNetwork(request: GlobalNetworks.UpdateGlobalNetworkRequest, options?: RequestOptions): ApiPromise&lt;UpdateGlobalNetworkResponse, GlobalNetworks.UpdateGlobalNetworkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing global network. To remove information for any of the parameters, specify an empty string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.globalNetworks.updateGlobalNetwork({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateGlobalNetworkResponse
} catch (err) {
  // TODO: Handle 'err' of type GlobalNetworks.UpdateGlobalNetworkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalNetworks
  .updateGlobalNetwork({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateGlobalNetworkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of your global network. |
| <code>body?</code> | <code>[GlobalNetworksRequestUpdateGlobalNetwork](src/models/global-networks-request-update-global-network.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalNetworks.updateGlobalNetwork(request)`

- **OnSuccess**: <code>[UpdateGlobalNetworkResponse](src/models/update-global-network-response.ts)</code>
- **OnError**: throws <code>[GlobalNetworks.UpdateGlobalNetworkError](src/resources/global-networks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.globalNetworks.updateGlobalNetwork(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateGlobalNetworkResponse, GlobalNetworks.UpdateGlobalNetworkError&gt;</code>, with `result.value` of type <code>[UpdateGlobalNetworkResponse](src/models/update-global-network-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LinkAssociations

> Source: [LinkAssociations](src/resources/link-associations.ts)

<details>
<summary><code>associateLink(request: LinkAssociations.AssociateLinkRequest, options?: RequestOptions): ApiPromise&lt;AssociateLinkResponse, LinkAssociations.AssociateLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a link to a device. A device can be associated to multiple links and a link can be associated to multiple devices. The device and link must be in the same global network and the same site.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.linkAssociations.associateLink({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type AssociateLinkResponse
} catch (err) {
  // TODO: Handle 'err' of type LinkAssociations.AssociateLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.linkAssociations
  .associateLink({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateLinkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksLinkAssociationsRequest](src/models/global-networks-link-associations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.linkAssociations.associateLink(request)`

- **OnSuccess**: <code>[AssociateLinkResponse](src/models/associate-link-response.ts)</code>
- **OnError**: throws <code>[LinkAssociations.AssociateLinkError](src/resources/link-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.linkAssociations.associateLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateLinkResponse, LinkAssociations.AssociateLinkError&gt;</code>, with `result.value` of type <code>[AssociateLinkResponse](src/models/associate-link-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateLink(request: LinkAssociations.DisassociateLinkRequest, options?: RequestOptions): ApiPromise&lt;DisassociateLinkResponse, LinkAssociations.DisassociateLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates an existing device from a link. You must first disassociate any customer gateways that are associated with the link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.linkAssociations.disassociateLink({
    globalNetworkId: "some example string",
    deviceId: "some example string",
    linkId: "some example string",
  });
  // TODO: Handle 'response' of type DisassociateLinkResponse
} catch (err) {
  // TODO: Handle 'err' of type LinkAssociations.DisassociateLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.linkAssociations
  .disassociateLink({
    globalNetworkId: "some example string",
    deviceId: "some example string",
    linkId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateLinkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>deviceId</code> | <code>string</code> | The ID of the device. |
| <code>linkId</code> | <code>string</code> | The ID of the link. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.linkAssociations.disassociateLink(request)`

- **OnSuccess**: <code>[DisassociateLinkResponse](src/models/disassociate-link-response.ts)</code>
- **OnError**: throws <code>[LinkAssociations.DisassociateLinkError](src/resources/link-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.linkAssociations.disassociateLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateLinkResponse, LinkAssociations.DisassociateLinkError&gt;</code>, with `result.value` of type <code>[DisassociateLinkResponse](src/models/disassociate-link-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLinkAssociations(request: LinkAssociations.GetLinkAssociationsRequest, options?: RequestOptions): ApiPromise&lt;GetLinkAssociationsResponse, LinkAssociations.GetLinkAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the link associations for a device or a link. Either the device ID or the link ID must be specified.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.linkAssociations.getLinkAssociations({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type GetLinkAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type LinkAssociations.GetLinkAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.linkAssociations
  .getLinkAssociations({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLinkAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>deviceId?</code> | <code>string</code> | The ID of the device. |
| <code>linkId?</code> | <code>string</code> | The ID of the link. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.linkAssociations.getLinkAssociations(request)`

- **OnSuccess**: <code>[GetLinkAssociationsResponse](src/models/get-link-associations-response.ts)</code>
- **OnError**: throws <code>[LinkAssociations.GetLinkAssociationsError](src/resources/link-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.linkAssociations.getLinkAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLinkAssociationsResponse, LinkAssociations.GetLinkAssociationsError&gt;</code>, with `result.value` of type <code>[GetLinkAssociationsResponse](src/models/get-link-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Links

> Source: [Links](src/resources/links.ts)

<details>
<summary><code>createLink(request: Links.CreateLinkRequest, options?: RequestOptions): ApiPromise&lt;CreateLinkResponse, Links.CreateLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new link for a specified site.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.links.createLink({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type CreateLinkResponse
} catch (err) {
  // TODO: Handle 'err' of type Links.CreateLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.links.createLink({ globalNetworkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLinkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksLinksRequest](src/models/global-networks-links-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.links.createLink(request)`

- **OnSuccess**: <code>[CreateLinkResponse](src/models/create-link-response.ts)</code>
- **OnError**: throws <code>[Links.CreateLinkError](src/resources/links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.links.createLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLinkResponse, Links.CreateLinkError&gt;</code>, with `result.value` of type <code>[CreateLinkResponse](src/models/create-link-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLink(request: Links.DeleteLinkRequest, options?: RequestOptions): ApiPromise&lt;DeleteLinkResponse, Links.DeleteLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing link. You must first disassociate the link from any devices and customer gateways.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.links.deleteLink({
    globalNetworkId: "some example string",
    linkId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteLinkResponse
} catch (err) {
  // TODO: Handle 'err' of type Links.DeleteLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.links
  .deleteLink({ globalNetworkId: "some example string", linkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteLinkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>linkId</code> | <code>string</code> | The ID of the link. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.links.deleteLink(request)`

- **OnSuccess**: <code>[DeleteLinkResponse](src/models/delete-link-response.ts)</code>
- **OnError**: throws <code>[Links.DeleteLinkError](src/resources/links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.links.deleteLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteLinkResponse, Links.DeleteLinkError&gt;</code>, with `result.value` of type <code>[DeleteLinkResponse](src/models/delete-link-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLinks(request: Links.GetLinksRequest, options?: RequestOptions): ApiPromise&lt;GetLinksResponse, Links.GetLinksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about one or more links in a specified global network. If you specify the site ID, you cannot specify the type or provider in the same request. You can specify the type and provider in the same request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.links.getLinks({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type GetLinksResponse
} catch (err) {
  // TODO: Handle 'err' of type Links.GetLinksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.links.getLinks({ globalNetworkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLinksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>linkIds?</code> | <code>string[]</code> | One or more link IDs. The maximum is 10. |
| <code>siteId?</code> | <code>string</code> | The ID of the site. |
| <code>type?</code> | <code>string</code> | The link type. |
| <code>provider?</code> | <code>string</code> | The link provider. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.links.getLinks(request)`

- **OnSuccess**: <code>[GetLinksResponse](src/models/get-links-response.ts)</code>
- **OnError**: throws <code>[Links.GetLinksError](src/resources/links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.links.getLinks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLinksResponse, Links.GetLinksError&gt;</code>, with `result.value` of type <code>[GetLinksResponse](src/models/get-links-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLink(request: Links.UpdateLinkRequest, options?: RequestOptions): ApiPromise&lt;UpdateLinkResponse, Links.UpdateLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the details for an existing link. To remove information for any of the parameters, specify an empty string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.links.updateLink({
    globalNetworkId: "some example string",
    linkId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateLinkResponse
} catch (err) {
  // TODO: Handle 'err' of type Links.UpdateLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.links
  .updateLink({ globalNetworkId: "some example string", linkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateLinkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>linkId</code> | <code>string</code> | The ID of the link. |
| <code>body?</code> | <code>[GlobalNetworksLinksRequestUpdateLink](src/models/global-networks-links-request-update-link.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.links.updateLink(request)`

- **OnSuccess**: <code>[UpdateLinkResponse](src/models/update-link-response.ts)</code>
- **OnError**: throws <code>[Links.UpdateLinkError](src/resources/links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.links.updateLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateLinkResponse, Links.UpdateLinkError&gt;</code>, with `result.value` of type <code>[UpdateLinkResponse](src/models/update-link-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>acceptAttachment(request: Operations.AcceptAttachmentRequest, options?: RequestOptions): ApiPromise&lt;AcceptAttachmentResponse, Operations.AcceptAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a core network attachment request. Once the attachment request is accepted by a core network owner, the attachment is created and connected to a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.acceptAttachment({ attachmentId: "some example string" });
  // TODO: Handle 'response' of type AcceptAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AcceptAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .acceptAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AcceptAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the attachment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.acceptAttachment(request)`

- **OnSuccess**: <code>[AcceptAttachmentResponse](src/models/accept-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.AcceptAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.acceptAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AcceptAttachmentResponse, Operations.AcceptAttachmentError&gt;</code>, with `result.value` of type <code>[AcceptAttachmentResponse](src/models/accept-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConnectAttachment(request?: Operations.CreateConnectAttachmentRequest, options?: RequestOptions): ApiPromise&lt;CreateConnectAttachmentResponse, Operations.CreateConnectAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a core network Connect attachment from a specified core network attachment. A core network Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a core network and an appliance. A core network Connect attachment uses an existing VPC attachment as the underlying transport mechanism.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createConnectAttachment();
  // TODO: Handle 'response' of type CreateConnectAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateConnectAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createConnectAttachment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConnectAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectAttachmentsRequest](src/models/connect-attachments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createConnectAttachment(request)`

- **OnSuccess**: <code>[CreateConnectAttachmentResponse](src/models/create-connect-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateConnectAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createConnectAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConnectAttachmentResponse, Operations.CreateConnectAttachmentError&gt;</code>, with `result.value` of type <code>[CreateConnectAttachmentResponse](src/models/create-connect-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCoreNetworkPrefixListAssociation(request?: Operations.CreateCoreNetworkPrefixListAssociationRequest, options?: RequestOptions): ApiPromise&lt;CreateCoreNetworkPrefixListAssociationResponse, Operations.CreateCoreNetworkPrefixListAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an association between a core network and a prefix list for routing control.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createCoreNetworkPrefixListAssociation();
  // TODO: Handle 'response' of type CreateCoreNetworkPrefixListAssociationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateCoreNetworkPrefixListAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createCoreNetworkPrefixListAssociation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCoreNetworkPrefixListAssociationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PrefixListRequest](src/models/prefix-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createCoreNetworkPrefixListAssociation(request)`

- **OnSuccess**: <code>[CreateCoreNetworkPrefixListAssociationResponse](src/models/create-core-network-prefix-list-association-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateCoreNetworkPrefixListAssociationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createCoreNetworkPrefixListAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCoreNetworkPrefixListAssociationResponse, Operations.CreateCoreNetworkPrefixListAssociationError&gt;</code>, with `result.value` of type <code>[CreateCoreNetworkPrefixListAssociationResponse](src/models/create-core-network-prefix-list-association-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSiteToSiteVpnAttachment(request?: Operations.CreateSiteToSiteVpnAttachmentRequest, options?: RequestOptions): ApiPromise&lt;CreateSiteToSiteVpnAttachmentResponse, Operations.CreateSiteToSiteVpnAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon Web Services site-to-site VPN attachment on an edge location of a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createSiteToSiteVpnAttachment();
  // TODO: Handle 'response' of type CreateSiteToSiteVpnAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateSiteToSiteVpnAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createSiteToSiteVpnAttachment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSiteToSiteVpnAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SiteToSiteVpnAttachmentsRequest](src/models/site-to-site-vpn-attachments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createSiteToSiteVpnAttachment(request)`

- **OnSuccess**: <code>[CreateSiteToSiteVpnAttachmentResponse](src/models/create-site-to-site-vpn-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateSiteToSiteVpnAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createSiteToSiteVpnAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSiteToSiteVpnAttachmentResponse, Operations.CreateSiteToSiteVpnAttachmentError&gt;</code>, with `result.value` of type <code>[CreateSiteToSiteVpnAttachmentResponse](src/models/create-site-to-site-vpn-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTransitGatewayPeering(request?: Operations.CreateTransitGatewayPeeringRequest, options?: RequestOptions): ApiPromise&lt;CreateTransitGatewayPeeringResponse, Operations.CreateTransitGatewayPeeringError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a transit gateway peering connection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createTransitGatewayPeering();
  // TODO: Handle 'response' of type CreateTransitGatewayPeeringResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateTransitGatewayPeeringError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createTransitGatewayPeering().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateTransitGatewayPeeringResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TransitGatewayPeeringsRequest](src/models/transit-gateway-peerings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createTransitGatewayPeering(request)`

- **OnSuccess**: <code>[CreateTransitGatewayPeeringResponse](src/models/create-transit-gateway-peering-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateTransitGatewayPeeringError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createTransitGatewayPeering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateTransitGatewayPeeringResponse, Operations.CreateTransitGatewayPeeringError&gt;</code>, with `result.value` of type <code>[CreateTransitGatewayPeeringResponse](src/models/create-transit-gateway-peering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTransitGatewayRouteTableAttachment(request?: Operations.CreateTransitGatewayRouteTableAttachmentRequest, options?: RequestOptions): ApiPromise&lt;CreateTransitGatewayRouteTableAttachmentResponse, Operations.CreateTransitGatewayRouteTableAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a transit gateway route table attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createTransitGatewayRouteTableAttachment();
  // TODO: Handle 'response' of type CreateTransitGatewayRouteTableAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateTransitGatewayRouteTableAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createTransitGatewayRouteTableAttachment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateTransitGatewayRouteTableAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TransitGatewayRouteTableAttachmentsRequest](src/models/transit-gateway-route-table-attachments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createTransitGatewayRouteTableAttachment(request)`

- **OnSuccess**: <code>[CreateTransitGatewayRouteTableAttachmentResponse](src/models/create-transit-gateway-route-table-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateTransitGatewayRouteTableAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createTransitGatewayRouteTableAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateTransitGatewayRouteTableAttachmentResponse, Operations.CreateTransitGatewayRouteTableAttachmentError&gt;</code>, with `result.value` of type <code>[CreateTransitGatewayRouteTableAttachmentResponse](src/models/create-transit-gateway-route-table-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAttachment(request: Operations.DeleteAttachmentRequest, options?: RequestOptions): ApiPromise&lt;DeleteAttachmentResponse, Operations.DeleteAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an attachment. Supports all attachment types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteAttachment({ attachmentId: "some example string" });
  // TODO: Handle 'response' of type DeleteAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the attachment to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteAttachment(request)`

- **OnSuccess**: <code>[DeleteAttachmentResponse](src/models/delete-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.DeleteAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAttachmentResponse, Operations.DeleteAttachmentError&gt;</code>, with `result.value` of type <code>[DeleteAttachmentResponse](src/models/delete-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCoreNetworkPolicyVersion(request: Operations.DeleteCoreNetworkPolicyVersionRequest, options?: RequestOptions): ApiPromise&lt;DeleteCoreNetworkPolicyVersionResponse, Operations.DeleteCoreNetworkPolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a policy version from a core network. You can't delete the current LIVE policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteCoreNetworkPolicyVersion({
    coreNetworkId: "some example string",
    policyVersionId: 1,
  });
  // TODO: Handle 'response' of type DeleteCoreNetworkPolicyVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteCoreNetworkPolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteCoreNetworkPolicyVersion({ coreNetworkId: "some example string", policyVersionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteCoreNetworkPolicyVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network for the deleted policy. |
| <code>policyVersionId</code> | <code>number</code> | The version ID of the deleted policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteCoreNetworkPolicyVersion(request)`

- **OnSuccess**: <code>[DeleteCoreNetworkPolicyVersionResponse](src/models/delete-core-network-policy-version-response.ts)</code>
- **OnError**: throws <code>[Operations.DeleteCoreNetworkPolicyVersionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteCoreNetworkPolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteCoreNetworkPolicyVersionResponse, Operations.DeleteCoreNetworkPolicyVersionError&gt;</code>, with `result.value` of type <code>[DeleteCoreNetworkPolicyVersionResponse](src/models/delete-core-network-policy-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePeering(request: Operations.DeletePeeringRequest, options?: RequestOptions): ApiPromise&lt;DeletePeeringResponse, Operations.DeletePeeringError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing peering connection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deletePeering({ peeringId: "some example string" });
  // TODO: Handle 'response' of type DeletePeeringResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeletePeeringError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deletePeering({ peeringId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePeeringResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>peeringId</code> | <code>string</code> | The ID of the peering connection to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deletePeering(request)`

- **OnSuccess**: <code>[DeletePeeringResponse](src/models/delete-peering-response.ts)</code>
- **OnError**: throws <code>[Operations.DeletePeeringError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deletePeering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePeeringResponse, Operations.DeletePeeringError&gt;</code>, with `result.value` of type <code>[DeletePeeringResponse](src/models/delete-peering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeCoreNetworkChangeSet(request: Operations.ExecuteCoreNetworkChangeSetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.ExecuteCoreNetworkChangeSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Executes a change set on your core network. Deploys changes globally based on the policy submitted..

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.executeCoreNetworkChangeSet({
    coreNetworkId: "some example string",
    policyVersionId: 1,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExecuteCoreNetworkChangeSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .executeCoreNetworkChangeSet({ coreNetworkId: "some example string", policyVersionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network. |
| <code>policyVersionId</code> | <code>number</code> | The ID of the policy version. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.executeCoreNetworkChangeSet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.ExecuteCoreNetworkChangeSetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.executeCoreNetworkChangeSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.ExecuteCoreNetworkChangeSetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnectAttachment(request: Operations.GetConnectAttachmentRequest, options?: RequestOptions): ApiPromise&lt;GetConnectAttachmentResponse, Operations.GetConnectAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a core network Connect attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getConnectAttachment({ attachmentId: "some example string" });
  // TODO: Handle 'response' of type GetConnectAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetConnectAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getConnectAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the attachment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getConnectAttachment(request)`

- **OnSuccess**: <code>[GetConnectAttachmentResponse](src/models/get-connect-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.GetConnectAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getConnectAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectAttachmentResponse, Operations.GetConnectAttachmentError&gt;</code>, with `result.value` of type <code>[GetConnectAttachmentResponse](src/models/get-connect-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCoreNetworkChangeEvents(request: Operations.GetCoreNetworkChangeEventsRequest, options?: RequestOptions): ApiPromise&lt;GetCoreNetworkChangeEventsResponse, Operations.GetCoreNetworkChangeEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a core network change event.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getCoreNetworkChangeEvents({
    coreNetworkId: "some example string",
    policyVersionId: 1,
  });
  // TODO: Handle 'response' of type GetCoreNetworkChangeEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCoreNetworkChangeEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCoreNetworkChangeEvents({ coreNetworkId: "some example string", policyVersionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCoreNetworkChangeEventsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network. |
| <code>policyVersionId</code> | <code>number</code> | The ID of the policy version. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCoreNetworkChangeEvents(request)`

- **OnSuccess**: <code>[GetCoreNetworkChangeEventsResponse](src/models/get-core-network-change-events-response.ts)</code>
- **OnError**: throws <code>[Operations.GetCoreNetworkChangeEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCoreNetworkChangeEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCoreNetworkChangeEventsResponse, Operations.GetCoreNetworkChangeEventsError&gt;</code>, with `result.value` of type <code>[GetCoreNetworkChangeEventsResponse](src/models/get-core-network-change-events-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCoreNetworkChangeSet(request: Operations.GetCoreNetworkChangeSetRequest, options?: RequestOptions): ApiPromise&lt;GetCoreNetworkChangeSetResponse, Operations.GetCoreNetworkChangeSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a change set between the LIVE core network policy and a submitted policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getCoreNetworkChangeSet({
    coreNetworkId: "some example string",
    policyVersionId: 1,
  });
  // TODO: Handle 'response' of type GetCoreNetworkChangeSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCoreNetworkChangeSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCoreNetworkChangeSet({ coreNetworkId: "some example string", policyVersionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCoreNetworkChangeSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network. |
| <code>policyVersionId</code> | <code>number</code> | The ID of the policy version. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCoreNetworkChangeSet(request)`

- **OnSuccess**: <code>[GetCoreNetworkChangeSetResponse](src/models/get-core-network-change-set-response.ts)</code>
- **OnError**: throws <code>[Operations.GetCoreNetworkChangeSetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCoreNetworkChangeSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCoreNetworkChangeSetResponse, Operations.GetCoreNetworkChangeSetError&gt;</code>, with `result.value` of type <code>[GetCoreNetworkChangeSetResponse](src/models/get-core-network-change-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCoreNetworkPolicy(request: Operations.GetCoreNetworkPolicyRequest, options?: RequestOptions): ApiPromise&lt;GetCoreNetworkPolicyResponse, Operations.GetCoreNetworkPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about a core network policy. You can get details about your current live policy or any previous policy version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getCoreNetworkPolicy({ coreNetworkId: "some example string" });
  // TODO: Handle 'response' of type GetCoreNetworkPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCoreNetworkPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCoreNetworkPolicy({ coreNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCoreNetworkPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network. |
| <code>policyVersionId?</code> | <code>number</code> | The ID of a core network policy version. |
| <code>alias?</code> | <code>[AliasGetCoreNetworkPolicy](src/models/alias-get-core-network-policy.ts)</code> | The alias of a core network policy |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCoreNetworkPolicy(request)`

- **OnSuccess**: <code>[GetCoreNetworkPolicyResponse](src/models/get-core-network-policy-response.ts)</code>
- **OnError**: throws <code>[Operations.GetCoreNetworkPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCoreNetworkPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCoreNetworkPolicyResponse, Operations.GetCoreNetworkPolicyError&gt;</code>, with `result.value` of type <code>[GetCoreNetworkPolicyResponse](src/models/get-core-network-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNetworkResourceCounts(request: Operations.GetNetworkResourceCountsRequest, options?: RequestOptions): ApiPromise&lt;GetNetworkResourceCountsResponse, Operations.GetNetworkResourceCountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the count of network resources, by resource type, for the specified global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getNetworkResourceCounts({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type GetNetworkResourceCountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetNetworkResourceCountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getNetworkResourceCounts({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNetworkResourceCountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>resourceType?</code> | <code>string</code> | The resource type. The following are the supported resource types for Direct Connect: dxcon dx-gateway dx-vif The following are the supported resource types for Network Manager: attachment connect-peer connection core-network device link peering site The following are the supported resource types for Amazon VPC: customer-gateway transit-gateway transit-gateway-attachment transit-gateway-connect-peer transit-gateway-route-table vpn-connection |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getNetworkResourceCounts(request)`

- **OnSuccess**: <code>[GetNetworkResourceCountsResponse](src/models/get-network-resource-counts-response.ts)</code>
- **OnError**: throws <code>[Operations.GetNetworkResourceCountsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getNetworkResourceCounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNetworkResourceCountsResponse, Operations.GetNetworkResourceCountsError&gt;</code>, with `result.value` of type <code>[GetNetworkResourceCountsResponse](src/models/get-network-resource-counts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNetworkResourceRelationships(request: Operations.GetNetworkResourceRelationshipsRequest, options?: RequestOptions): ApiPromise&lt;GetNetworkResourceRelationshipsResponse, Operations.GetNetworkResourceRelationshipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the network resource relationships for the specified global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getNetworkResourceRelationships({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type GetNetworkResourceRelationshipsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetNetworkResourceRelationshipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getNetworkResourceRelationships({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNetworkResourceRelationshipsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>coreNetworkId?</code> | <code>string</code> | The ID of a core network. |
| <code>registeredGatewayArn?</code> | <code>string</code> | The ARN of the registered gateway. |
| <code>awsRegion?</code> | <code>string</code> | The Amazon Web Services Region. |
| <code>accountId?</code> | <code>string</code> | The Amazon Web Services account ID. |
| <code>resourceType?</code> | <code>string</code> | The resource type. The following are the supported resource types for Direct Connect: dxcon dx-gateway dx-vif The following are the supported resource types for Network Manager: attachment connect-peer connection core-network device link peering site The following are the supported resource types for Amazon VPC: customer-gateway transit-gateway transit-gateway-attachment transit-gateway-connect-peer transit-gateway-route-table vpn-connection |
| <code>resourceArn?</code> | <code>string</code> | The ARN of the gateway. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getNetworkResourceRelationships(request)`

- **OnSuccess**: <code>[GetNetworkResourceRelationshipsResponse](src/models/get-network-resource-relationships-response.ts)</code>
- **OnError**: throws <code>[Operations.GetNetworkResourceRelationshipsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getNetworkResourceRelationships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNetworkResourceRelationshipsResponse, Operations.GetNetworkResourceRelationshipsError&gt;</code>, with `result.value` of type <code>[GetNetworkResourceRelationshipsResponse](src/models/get-network-resource-relationships-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNetworkResources(request: Operations.GetNetworkResourcesRequest, options?: RequestOptions): ApiPromise&lt;GetNetworkResourcesResponse, Operations.GetNetworkResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the network resources for the specified global network. The results include information from the corresponding Describe call for the resource, minus any sensitive information such as pre-shared keys.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getNetworkResources({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type GetNetworkResourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetNetworkResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getNetworkResources({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNetworkResourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>coreNetworkId?</code> | <code>string</code> | The ID of a core network. |
| <code>registeredGatewayArn?</code> | <code>string</code> | The ARN of the gateway. |
| <code>awsRegion?</code> | <code>string</code> | The Amazon Web Services Region. |
| <code>accountId?</code> | <code>string</code> | The Amazon Web Services account ID. |
| <code>resourceType?</code> | <code>string</code> | The resource type. The following are the supported resource types for Direct Connect: dxcon dx-gateway dx-vif The following are the supported resource types for Network Manager: attachment connect-peer connection core-network device link peering site The following are the supported resource types for Amazon VPC: customer-gateway transit-gateway transit-gateway-attachment transit-gateway-connect-peer transit-gateway-route-table vpn-connection |
| <code>resourceArn?</code> | <code>string</code> | The ARN of the resource. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getNetworkResources(request)`

- **OnSuccess**: <code>[GetNetworkResourcesResponse](src/models/get-network-resources-response.ts)</code>
- **OnError**: throws <code>[Operations.GetNetworkResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getNetworkResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNetworkResourcesResponse, Operations.GetNetworkResourcesError&gt;</code>, with `result.value` of type <code>[GetNetworkResourcesResponse](src/models/get-network-resources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNetworkRoutes(request: Operations.GetNetworkRoutesRequest, options?: RequestOptions): ApiPromise&lt;GetNetworkRoutesResponse, Operations.GetNetworkRoutesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the network routes of the specified global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getNetworkRoutes({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type GetNetworkRoutesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetNetworkRoutesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getNetworkRoutes({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNetworkRoutesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksNetworkRoutesRequest](src/models/global-networks-network-routes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getNetworkRoutes(request)`

- **OnSuccess**: <code>[GetNetworkRoutesResponse](src/models/get-network-routes-response.ts)</code>
- **OnError**: throws <code>[Operations.GetNetworkRoutesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getNetworkRoutes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNetworkRoutesResponse, Operations.GetNetworkRoutesError&gt;</code>, with `result.value` of type <code>[GetNetworkRoutesResponse](src/models/get-network-routes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getNetworkTelemetry(request: Operations.GetNetworkTelemetryRequest, options?: RequestOptions): ApiPromise&lt;GetNetworkTelemetryResponse, Operations.GetNetworkTelemetryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the network telemetry of the specified global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getNetworkTelemetry({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type GetNetworkTelemetryResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetNetworkTelemetryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getNetworkTelemetry({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetNetworkTelemetryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>coreNetworkId?</code> | <code>string</code> | The ID of a core network. |
| <code>registeredGatewayArn?</code> | <code>string</code> | The ARN of the gateway. |
| <code>awsRegion?</code> | <code>string</code> | The Amazon Web Services Region. |
| <code>accountId?</code> | <code>string</code> | The Amazon Web Services account ID. |
| <code>resourceType?</code> | <code>string</code> | The resource type. The following are the supported resource types: connect-peer transit-gateway-connect-peer vpn-connection |
| <code>resourceArn?</code> | <code>string</code> | The ARN of the resource. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getNetworkTelemetry(request)`

- **OnSuccess**: <code>[GetNetworkTelemetryResponse](src/models/get-network-telemetry-response.ts)</code>
- **OnError**: throws <code>[Operations.GetNetworkTelemetryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getNetworkTelemetry(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetNetworkTelemetryResponse, Operations.GetNetworkTelemetryError&gt;</code>, with `result.value` of type <code>[GetNetworkTelemetryResponse](src/models/get-network-telemetry-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRouteAnalysis(request: Operations.GetRouteAnalysisRequest, options?: RequestOptions): ApiPromise&lt;GetRouteAnalysisResponse, Operations.GetRouteAnalysisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified route analysis.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getRouteAnalysis({
    globalNetworkId: "some example string",
    routeAnalysisId: "some example string",
  });
  // TODO: Handle 'response' of type GetRouteAnalysisResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRouteAnalysisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRouteAnalysis({ globalNetworkId: "some example string", routeAnalysisId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRouteAnalysisResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>routeAnalysisId</code> | <code>string</code> | The ID of the route analysis. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRouteAnalysis(request)`

- **OnSuccess**: <code>[GetRouteAnalysisResponse](src/models/get-route-analysis-response.ts)</code>
- **OnError**: throws <code>[Operations.GetRouteAnalysisError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRouteAnalysis(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRouteAnalysisResponse, Operations.GetRouteAnalysisError&gt;</code>, with `result.value` of type <code>[GetRouteAnalysisResponse](src/models/get-route-analysis-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSiteToSiteVpnAttachment(request: Operations.GetSiteToSiteVpnAttachmentRequest, options?: RequestOptions): ApiPromise&lt;GetSiteToSiteVpnAttachmentResponse, Operations.GetSiteToSiteVpnAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a site-to-site VPN attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSiteToSiteVpnAttachment({
    attachmentId: "some example string",
  });
  // TODO: Handle 'response' of type GetSiteToSiteVpnAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSiteToSiteVpnAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSiteToSiteVpnAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSiteToSiteVpnAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the attachment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSiteToSiteVpnAttachment(request)`

- **OnSuccess**: <code>[GetSiteToSiteVpnAttachmentResponse](src/models/get-site-to-site-vpn-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.GetSiteToSiteVpnAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSiteToSiteVpnAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSiteToSiteVpnAttachmentResponse, Operations.GetSiteToSiteVpnAttachmentError&gt;</code>, with `result.value` of type <code>[GetSiteToSiteVpnAttachmentResponse](src/models/get-site-to-site-vpn-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTransitGatewayPeering(request: Operations.GetTransitGatewayPeeringRequest, options?: RequestOptions): ApiPromise&lt;GetTransitGatewayPeeringResponse, Operations.GetTransitGatewayPeeringError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a transit gateway peer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getTransitGatewayPeering({ peeringId: "some example string" });
  // TODO: Handle 'response' of type GetTransitGatewayPeeringResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTransitGatewayPeeringError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTransitGatewayPeering({ peeringId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTransitGatewayPeeringResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>peeringId</code> | <code>string</code> | The ID of the peering request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTransitGatewayPeering(request)`

- **OnSuccess**: <code>[GetTransitGatewayPeeringResponse](src/models/get-transit-gateway-peering-response.ts)</code>
- **OnError**: throws <code>[Operations.GetTransitGatewayPeeringError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTransitGatewayPeering(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTransitGatewayPeeringResponse, Operations.GetTransitGatewayPeeringError&gt;</code>, with `result.value` of type <code>[GetTransitGatewayPeeringResponse](src/models/get-transit-gateway-peering-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTransitGatewayRouteTableAttachment(request: Operations.GetTransitGatewayRouteTableAttachmentRequest, options?: RequestOptions): ApiPromise&lt;GetTransitGatewayRouteTableAttachmentResponse, Operations.GetTransitGatewayRouteTableAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a transit gateway route table attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getTransitGatewayRouteTableAttachment({
    attachmentId: "some example string",
  });
  // TODO: Handle 'response' of type GetTransitGatewayRouteTableAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTransitGatewayRouteTableAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTransitGatewayRouteTableAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTransitGatewayRouteTableAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the transit gateway route table attachment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTransitGatewayRouteTableAttachment(request)`

- **OnSuccess**: <code>[GetTransitGatewayRouteTableAttachmentResponse](src/models/get-transit-gateway-route-table-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.GetTransitGatewayRouteTableAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTransitGatewayRouteTableAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTransitGatewayRouteTableAttachmentResponse, Operations.GetTransitGatewayRouteTableAttachmentError&gt;</code>, with `result.value` of type <code>[GetTransitGatewayRouteTableAttachmentResponse](src/models/get-transit-gateway-route-table-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAttachmentNatConfigurations(request?: Operations.ListAttachmentNatConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListAttachmentNatConfigurationsResponse, Operations.ListAttachmentNatConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the NAT configurations of core network attachments. You must specify either a core network ID or an attachment ID. Only the core network owner can list NAT configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAttachmentNatConfigurations();
  // TODO: Handle 'response' of type ListAttachmentNatConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAttachmentNatConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listAttachmentNatConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAttachmentNatConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[NatConfigurationsRequest](src/models/nat-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAttachmentNatConfigurations(request)`

- **OnSuccess**: <code>[ListAttachmentNatConfigurationsResponse](src/models/list-attachment-nat-configurations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAttachmentNatConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAttachmentNatConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAttachmentNatConfigurationsResponse, Operations.ListAttachmentNatConfigurationsError&gt;</code>, with `result.value` of type <code>[ListAttachmentNatConfigurationsResponse](src/models/list-attachment-nat-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAttachmentRoutingPolicyAssociations(request: Operations.ListAttachmentRoutingPolicyAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListAttachmentRoutingPolicyAssociationsResponse, Operations.ListAttachmentRoutingPolicyAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the routing policy associations for attachments in a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAttachmentRoutingPolicyAssociations({
    coreNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type ListAttachmentRoutingPolicyAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAttachmentRoutingPolicyAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAttachmentRoutingPolicyAssociations({ coreNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAttachmentRoutingPolicyAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of the core network to list attachment routing policy associations for. |
| <code>attachmentId?</code> | <code>string</code> | The ID of a specific attachment to filter the routing policy associations. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single page. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAttachmentRoutingPolicyAssociations(request)`

- **OnSuccess**: <code>[ListAttachmentRoutingPolicyAssociationsResponse](src/models/list-attachment-routing-policy-associations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAttachmentRoutingPolicyAssociationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAttachmentRoutingPolicyAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAttachmentRoutingPolicyAssociationsResponse, Operations.ListAttachmentRoutingPolicyAssociationsError&gt;</code>, with `result.value` of type <code>[ListAttachmentRoutingPolicyAssociationsResponse](src/models/list-attachment-routing-policy-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAttachments(request?: Operations.ListAttachmentsRequest, options?: RequestOptions): ApiPromise&lt;ListAttachmentsResponse, Operations.ListAttachmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of core network attachments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAttachments();
  // TODO: Handle 'response' of type ListAttachmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAttachmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listAttachments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAttachmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId?</code> | <code>string</code> | The ID of a core network. |
| <code>attachmentType?</code> | <code>[AttachmentTypeListAttachments](src/models/attachment-type-list-attachments.ts)</code> | The type of attachment. |
| <code>edgeLocation?</code> | <code>string</code> | The Region where the edge is located. |
| <code>state?</code> | <code>[StateListAttachments](src/models/state-list-attachments.ts)</code> | The state of the attachment. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAttachments(request)`

- **OnSuccess**: <code>[ListAttachmentsResponse](src/models/list-attachments-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAttachmentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAttachments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAttachmentsResponse, Operations.ListAttachmentsError&gt;</code>, with `result.value` of type <code>[ListAttachmentsResponse](src/models/list-attachments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoreNetworkPolicyVersions(request: Operations.ListCoreNetworkPolicyVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListCoreNetworkPolicyVersionsResponse, Operations.ListCoreNetworkPolicyVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of core network policy versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCoreNetworkPolicyVersions({
    coreNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type ListCoreNetworkPolicyVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCoreNetworkPolicyVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listCoreNetworkPolicyVersions({ coreNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoreNetworkPolicyVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCoreNetworkPolicyVersions(request)`

- **OnSuccess**: <code>[ListCoreNetworkPolicyVersionsResponse](src/models/list-core-network-policy-versions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListCoreNetworkPolicyVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCoreNetworkPolicyVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoreNetworkPolicyVersionsResponse, Operations.ListCoreNetworkPolicyVersionsError&gt;</code>, with `result.value` of type <code>[ListCoreNetworkPolicyVersionsResponse](src/models/list-core-network-policy-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoreNetworkPrefixListAssociations(request: Operations.ListCoreNetworkPrefixListAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListCoreNetworkPrefixListAssociationsResponse, Operations.ListCoreNetworkPrefixListAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the prefix list associations for a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCoreNetworkPrefixListAssociations({
    coreNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type ListCoreNetworkPrefixListAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCoreNetworkPrefixListAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listCoreNetworkPrefixListAssociations({ coreNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoreNetworkPrefixListAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of the core network to list prefix list associations for. |
| <code>prefixListArn?</code> | <code>string</code> | The ARN of a specific prefix list to filter the associations. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single page. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCoreNetworkPrefixListAssociations(request)`

- **OnSuccess**: <code>[ListCoreNetworkPrefixListAssociationsResponse](src/models/list-core-network-prefix-list-associations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListCoreNetworkPrefixListAssociationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCoreNetworkPrefixListAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoreNetworkPrefixListAssociationsResponse, Operations.ListCoreNetworkPrefixListAssociationsError&gt;</code>, with `result.value` of type <code>[ListCoreNetworkPrefixListAssociationsResponse](src/models/list-core-network-prefix-list-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoreNetworkRoutingInformation(request: Operations.ListCoreNetworkRoutingInformationRequest, options?: RequestOptions): ApiPromise&lt;ListCoreNetworkRoutingInformationResponse, Operations.ListCoreNetworkRoutingInformationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists routing information for a core network, including routes and their attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCoreNetworkRoutingInformation({
    coreNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type ListCoreNetworkRoutingInformationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCoreNetworkRoutingInformationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listCoreNetworkRoutingInformation({ coreNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoreNetworkRoutingInformationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of the core network to retrieve routing information for. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of routing information entries to return in a single page. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |
| <code>body?</code> | <code>[CoreNetworksCoreNetworkRoutingInformationRequest](src/models/core-networks-core-network-routing-information-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCoreNetworkRoutingInformation(request)`

- **OnSuccess**: <code>[ListCoreNetworkRoutingInformationResponse](src/models/list-core-network-routing-information-response.ts)</code>
- **OnError**: throws <code>[Operations.ListCoreNetworkRoutingInformationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCoreNetworkRoutingInformation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoreNetworkRoutingInformationResponse, Operations.ListCoreNetworkRoutingInformationError&gt;</code>, with `result.value` of type <code>[ListCoreNetworkRoutingInformationResponse](src/models/list-core-network-routing-information-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOrganizationServiceAccessStatus(request?: Operations.ListOrganizationServiceAccessStatusRequest, options?: RequestOptions): ApiPromise&lt;ListOrganizationServiceAccessStatusResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listOrganizationServiceAccessStatus();
  // TODO: Handle 'response' of type ListOrganizationServiceAccessStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listOrganizationServiceAccessStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOrganizationServiceAccessStatusResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listOrganizationServiceAccessStatus(request)`

- **OnSuccess**: <code>[ListOrganizationServiceAccessStatusResponse](src/models/list-organization-service-access-status-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.listOrganizationServiceAccessStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOrganizationServiceAccessStatusResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListOrganizationServiceAccessStatusResponse](src/models/list-organization-service-access-status-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPeerings(request?: Operations.ListPeeringsRequest, options?: RequestOptions): ApiPromise&lt;ListPeeringsResponse, Operations.ListPeeringsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the peerings for a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPeerings();
  // TODO: Handle 'response' of type ListPeeringsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPeeringsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listPeerings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPeeringsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId?</code> | <code>string</code> | The ID of a core network. |
| <code>peeringType?</code> | <code>[PeeringTypeListPeerings](src/models/peering-type-list-peerings.ts)</code> | Returns a list of a peering requests. |
| <code>edgeLocation?</code> | <code>string</code> | Returns a list edge locations for the |
| <code>state?</code> | <code>[StateListPeerings](src/models/state-list-peerings.ts)</code> | Returns a list of the peering request states. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPeerings(request)`

- **OnSuccess**: <code>[ListPeeringsResponse](src/models/list-peerings-response.ts)</code>
- **OnError**: throws <code>[Operations.ListPeeringsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPeerings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPeeringsResponse, Operations.ListPeeringsError&gt;</code>, with `result.value` of type <code>[ListPeeringsResponse](src/models/list-peerings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAttachmentRoutingPolicyLabel(request?: Operations.PutAttachmentRoutingPolicyLabelRequest, options?: RequestOptions): ApiPromise&lt;PutAttachmentRoutingPolicyLabelResponse, Operations.PutAttachmentRoutingPolicyLabelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a routing policy label to an attachment for traffic routing decisions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putAttachmentRoutingPolicyLabel();
  // TODO: Handle 'response' of type PutAttachmentRoutingPolicyLabelResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutAttachmentRoutingPolicyLabelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putAttachmentRoutingPolicyLabel().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutAttachmentRoutingPolicyLabelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RoutingPolicyLabelRequest](src/models/routing-policy-label-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putAttachmentRoutingPolicyLabel(request)`

- **OnSuccess**: <code>[PutAttachmentRoutingPolicyLabelResponse](src/models/put-attachment-routing-policy-label-response.ts)</code>
- **OnError**: throws <code>[Operations.PutAttachmentRoutingPolicyLabelError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putAttachmentRoutingPolicyLabel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutAttachmentRoutingPolicyLabelResponse, Operations.PutAttachmentRoutingPolicyLabelError&gt;</code>, with `result.value` of type <code>[PutAttachmentRoutingPolicyLabelResponse](src/models/put-attachment-routing-policy-label-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putCoreNetworkPolicy(request: Operations.PutCoreNetworkPolicyRequest, options?: RequestOptions): ApiPromise&lt;PutCoreNetworkPolicyResponse, Operations.PutCoreNetworkPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and the submitted policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putCoreNetworkPolicy({ coreNetworkId: "some example string" });
  // TODO: Handle 'response' of type PutCoreNetworkPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutCoreNetworkPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putCoreNetworkPolicy({ coreNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutCoreNetworkPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network. |
| <code>body?</code> | <code>[CoreNetworksCoreNetworkPolicyRequest](src/models/core-networks-core-network-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putCoreNetworkPolicy(request)`

- **OnSuccess**: <code>[PutCoreNetworkPolicyResponse](src/models/put-core-network-policy-response.ts)</code>
- **OnError**: throws <code>[Operations.PutCoreNetworkPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putCoreNetworkPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutCoreNetworkPolicyResponse, Operations.PutCoreNetworkPolicyError&gt;</code>, with `result.value` of type <code>[PutCoreNetworkPolicyResponse](src/models/put-core-network-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectAttachment(request: Operations.RejectAttachmentRequest, options?: RequestOptions): ApiPromise&lt;RejectAttachmentResponse, Operations.RejectAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects a core network attachment request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.rejectAttachment({ attachmentId: "some example string" });
  // TODO: Handle 'response' of type RejectAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RejectAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rejectAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RejectAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the attachment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rejectAttachment(request)`

- **OnSuccess**: <code>[RejectAttachmentResponse](src/models/reject-attachment-response.ts)</code>
- **OnError**: throws <code>[Operations.RejectAttachmentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rejectAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RejectAttachmentResponse, Operations.RejectAttachmentError&gt;</code>, with `result.value` of type <code>[RejectAttachmentResponse](src/models/reject-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeAttachmentRoutingPolicyLabel(request: Operations.RemoveAttachmentRoutingPolicyLabelRequest, options?: RequestOptions): ApiPromise&lt;RemoveAttachmentRoutingPolicyLabelResponse, Operations.RemoveAttachmentRoutingPolicyLabelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a routing policy label from an attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.removeAttachmentRoutingPolicyLabel({
    coreNetworkId: "some example string",
    attachmentId: "some example string",
  });
  // TODO: Handle 'response' of type RemoveAttachmentRoutingPolicyLabelResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveAttachmentRoutingPolicyLabelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeAttachmentRoutingPolicyLabel({
    coreNetworkId: "some example string",
    attachmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveAttachmentRoutingPolicyLabelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of the core network containing the attachment. |
| <code>attachmentId</code> | <code>string</code> | The ID of the attachment to remove the routing policy label from. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeAttachmentRoutingPolicyLabel(request)`

- **OnSuccess**: <code>[RemoveAttachmentRoutingPolicyLabelResponse](src/models/remove-attachment-routing-policy-label-response.ts)</code>
- **OnError**: throws <code>[Operations.RemoveAttachmentRoutingPolicyLabelError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeAttachmentRoutingPolicyLabel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveAttachmentRoutingPolicyLabelResponse, Operations.RemoveAttachmentRoutingPolicyLabelError&gt;</code>, with `result.value` of type <code>[RemoveAttachmentRoutingPolicyLabelResponse](src/models/remove-attachment-routing-policy-label-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreCoreNetworkPolicyVersion(request: Operations.RestoreCoreNetworkPolicyVersionRequest, options?: RequestOptions): ApiPromise&lt;RestoreCoreNetworkPolicyVersionResponse, Operations.RestoreCoreNetworkPolicyVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores a previous policy version as a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and restored policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.restoreCoreNetworkPolicyVersion({
    coreNetworkId: "some example string",
    policyVersionId: 1,
  });
  // TODO: Handle 'response' of type RestoreCoreNetworkPolicyVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.RestoreCoreNetworkPolicyVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .restoreCoreNetworkPolicyVersion({ coreNetworkId: "some example string", policyVersionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestoreCoreNetworkPolicyVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreNetworkId</code> | <code>string</code> | The ID of a core network. |
| <code>policyVersionId</code> | <code>number</code> | The ID of the policy version to restore. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.restoreCoreNetworkPolicyVersion(request)`

- **OnSuccess**: <code>[RestoreCoreNetworkPolicyVersionResponse](src/models/restore-core-network-policy-version-response.ts)</code>
- **OnError**: throws <code>[Operations.RestoreCoreNetworkPolicyVersionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.restoreCoreNetworkPolicyVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestoreCoreNetworkPolicyVersionResponse, Operations.RestoreCoreNetworkPolicyVersionError&gt;</code>, with `result.value` of type <code>[RestoreCoreNetworkPolicyVersionResponse](src/models/restore-core-network-policy-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startOrganizationServiceAccessUpdate(request?: Operations.StartOrganizationServiceAccessUpdateRequest, options?: RequestOptions): ApiPromise&lt;StartOrganizationServiceAccessUpdateResponse, Operations.StartOrganizationServiceAccessUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the Network Manager service for an Amazon Web Services Organization. This can only be called by a management account within the organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startOrganizationServiceAccessUpdate();
  // TODO: Handle 'response' of type StartOrganizationServiceAccessUpdateResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartOrganizationServiceAccessUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startOrganizationServiceAccessUpdate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartOrganizationServiceAccessUpdateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OrganizationsServiceAccessRequest](src/models/organizations-service-access-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startOrganizationServiceAccessUpdate(request)`

- **OnSuccess**: <code>[StartOrganizationServiceAccessUpdateResponse](src/models/start-organization-service-access-update-response.ts)</code>
- **OnError**: throws <code>[Operations.StartOrganizationServiceAccessUpdateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startOrganizationServiceAccessUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartOrganizationServiceAccessUpdateResponse, Operations.StartOrganizationServiceAccessUpdateError&gt;</code>, with `result.value` of type <code>[StartOrganizationServiceAccessUpdateResponse](src/models/start-organization-service-access-update-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startRouteAnalysis(request: Operations.StartRouteAnalysisRequest, options?: RequestOptions): ApiPromise&lt;StartRouteAnalysisResponse, Operations.StartRouteAnalysisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts analyzing the routing path between the specified source and destination. For more information, see Route Analyzer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startRouteAnalysis({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type StartRouteAnalysisResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartRouteAnalysisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startRouteAnalysis({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartRouteAnalysisResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksRouteAnalysesRequest](src/models/global-networks-route-analyses-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startRouteAnalysis(request)`

- **OnSuccess**: <code>[StartRouteAnalysisResponse](src/models/start-route-analysis-response.ts)</code>
- **OnError**: throws <code>[Operations.StartRouteAnalysisError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startRouteAnalysis(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartRouteAnalysisResponse, Operations.StartRouteAnalysisError&gt;</code>, with `result.value` of type <code>[StartRouteAnalysisResponse](src/models/start-route-analysis-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAttachmentNatConfiguration(request: Operations.UpdateAttachmentNatConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateAttachmentNatConfigurationResponse, Operations.UpdateAttachmentNatConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the NAT configuration of a core network attachment. You can enable or disable NAT gateway support, specify whether the core network installs system routes for the NAT CIDR blocks, and replace the NAT rules of the attachment. Specify at least one of NatGatewaySupport, NatSystemRouteSupport, or NatGatewayRules. Only the core network owner can update the NAT configuration of an attachment. The attachment must be in the AVAILABLE, PENDING_ATTACHMENT_ACCEPTANCE, or PENDING_TAG_ACCEPTANCE state. Changes are applied asynchronously, and the attachment is in the UPDATING state while they are applied. If the attachment is pending acceptance, the NAT configuration is stored and is applied after the attachment is accepted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateAttachmentNatConfiguration({
    attachmentId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAttachmentNatConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateAttachmentNatConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateAttachmentNatConfiguration({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAttachmentNatConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the attachment to update the NAT configuration for. |
| <code>body?</code> | <code>[AttachmentsNatConfigurationRequest](src/models/attachments-nat-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateAttachmentNatConfiguration(request)`

- **OnSuccess**: <code>[UpdateAttachmentNatConfigurationResponse](src/models/update-attachment-nat-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateAttachmentNatConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateAttachmentNatConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAttachmentNatConfigurationResponse, Operations.UpdateAttachmentNatConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateAttachmentNatConfigurationResponse](src/models/update-attachment-nat-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNetworkResourceMetadata(request: Operations.UpdateNetworkResourceMetadataRequest, options?: RequestOptions): ApiPromise&lt;UpdateNetworkResourceMetadataResponse, Operations.UpdateNetworkResourceMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the resource metadata for the specified global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateNetworkResourceMetadata({
    globalNetworkId: "some example string",
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type UpdateNetworkResourceMetadataResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateNetworkResourceMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateNetworkResourceMetadata({
    globalNetworkId: "some example string",
    resourceArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateNetworkResourceMetadataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |
| <code>body?</code> | <code>[GlobalNetworksNetworkResourcesMetadataRequest](src/models/global-networks-network-resources-metadata-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateNetworkResourceMetadata(request)`

- **OnSuccess**: <code>[UpdateNetworkResourceMetadataResponse](src/models/update-network-resource-metadata-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateNetworkResourceMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateNetworkResourceMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateNetworkResourceMetadataResponse, Operations.UpdateNetworkResourceMetadataError&gt;</code>, with `result.value` of type <code>[UpdateNetworkResourceMetadataResponse](src/models/update-network-resource-metadata-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourcePolicy

> Source: [ResourcePolicy](src/resources/resource-policy.ts)

<details>
<summary><code>deleteResourcePolicy(request: ResourcePolicy.DeleteResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ResourcePolicy.DeleteResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a resource policy for the specified resource. This revokes the access of the principals specified in the resource policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourcePolicy.deleteResourcePolicy({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicy.DeleteResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicy
  .deleteResourcePolicy({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the policy to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicy.deleteResourcePolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ResourcePolicy.DeleteResourcePolicyError](src/resources/resource-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicy.deleteResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ResourcePolicy.DeleteResourcePolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourcePolicy(request: ResourcePolicy.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;GetResourcePolicyResponse, ResourcePolicy.GetResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a resource policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourcePolicy.getResourcePolicy({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type GetResourcePolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicy.GetResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicy
  .getResourcePolicy({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetResourcePolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicy.getResourcePolicy(request)`

- **OnSuccess**: <code>[GetResourcePolicyResponse](src/models/get-resource-policy-response.ts)</code>
- **OnError**: throws <code>[ResourcePolicy.GetResourcePolicyError](src/resources/resource-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicy.getResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetResourcePolicyResponse, ResourcePolicy.GetResourcePolicyError&gt;</code>, with `result.value` of type <code>[GetResourcePolicyResponse](src/models/get-resource-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourcePolicy(request: ResourcePolicy.PutResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ResourcePolicy.PutResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a resource policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourcePolicy.putResourcePolicy({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicy.PutResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicy
  .putResourcePolicy({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource policy. |
| <code>body?</code> | <code>[ResourcePolicyRequest](src/models/resource-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicy.putResourcePolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ResourcePolicy.PutResourcePolicyError](src/resources/resource-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicy.putResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ResourcePolicy.PutResourcePolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sites

> Source: [Sites](src/resources/sites.ts)

<details>
<summary><code>createSite(request: Sites.CreateSiteRequest, options?: RequestOptions): ApiPromise&lt;CreateSiteResponse, Sites.CreateSiteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new site in a global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.createSite({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type CreateSiteResponse
} catch (err) {
  // TODO: Handle 'err' of type Sites.CreateSiteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites.createSite({ globalNetworkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSiteResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksSitesRequest](src/models/global-networks-sites-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.createSite(request)`

- **OnSuccess**: <code>[CreateSiteResponse](src/models/create-site-response.ts)</code>
- **OnError**: throws <code>[Sites.CreateSiteError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.createSite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSiteResponse, Sites.CreateSiteError&gt;</code>, with `result.value` of type <code>[CreateSiteResponse](src/models/create-site-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSite(request: Sites.DeleteSiteRequest, options?: RequestOptions): ApiPromise&lt;DeleteSiteResponse, Sites.DeleteSiteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing site. The site cannot be associated with any device or link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.deleteSite({
    globalNetworkId: "some example string",
    siteId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteSiteResponse
} catch (err) {
  // TODO: Handle 'err' of type Sites.DeleteSiteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites
  .deleteSite({ globalNetworkId: "some example string", siteId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteSiteResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>siteId</code> | <code>string</code> | The ID of the site. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.deleteSite(request)`

- **OnSuccess**: <code>[DeleteSiteResponse](src/models/delete-site-response.ts)</code>
- **OnError**: throws <code>[Sites.DeleteSiteError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.deleteSite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteSiteResponse, Sites.DeleteSiteError&gt;</code>, with `result.value` of type <code>[DeleteSiteResponse](src/models/delete-site-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSites(request: Sites.GetSitesRequest, options?: RequestOptions): ApiPromise&lt;GetSitesResponse, Sites.GetSitesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about one or more of your sites in a global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.getSites({ globalNetworkId: "some example string" });
  // TODO: Handle 'response' of type GetSitesResponse
} catch (err) {
  // TODO: Handle 'err' of type Sites.GetSitesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites.getSites({ globalNetworkId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSitesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>siteIds?</code> | <code>string[]</code> | One or more site IDs. The maximum is 10. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.getSites(request)`

- **OnSuccess**: <code>[GetSitesResponse](src/models/get-sites-response.ts)</code>
- **OnError**: throws <code>[Sites.GetSitesError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.getSites(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSitesResponse, Sites.GetSitesError&gt;</code>, with `result.value` of type <code>[GetSitesResponse](src/models/get-sites-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSite(request: Sites.UpdateSiteRequest, options?: RequestOptions): ApiPromise&lt;UpdateSiteResponse, Sites.UpdateSiteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the information for an existing site. To remove information for any of the parameters, specify an empty string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.updateSite({
    globalNetworkId: "some example string",
    siteId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateSiteResponse
} catch (err) {
  // TODO: Handle 'err' of type Sites.UpdateSiteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites
  .updateSite({ globalNetworkId: "some example string", siteId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSiteResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>siteId</code> | <code>string</code> | The ID of your site. |
| <code>body?</code> | <code>[GlobalNetworksSitesRequestUpdateSite](src/models/global-networks-sites-request-update-site.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.updateSite(request)`

- **OnSuccess**: <code>[UpdateSiteResponse](src/models/update-site-response.ts)</code>
- **OnError**: throws <code>[Sites.UpdateSiteError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.updateSite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSiteResponse, Sites.UpdateSiteError&gt;</code>, with `result.value` of type <code>[UpdateSiteResponse](src/models/update-site-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags for a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys to remove from the specified resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TransitGatewayConnectPeerAssociations

> Source: [TransitGatewayConnectPeerAssociations](src/resources/transit-gateway-connect-peer-associations.ts)

<details>
<summary><code>associateTransitGatewayConnectPeer(request: TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerRequest, options?: RequestOptions): ApiPromise&lt;AssociateTransitGatewayConnectPeerResponse, TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a transit gateway Connect peer with a device, and optionally, with a link. If you specify a link, it must be associated with the specified device. You can only associate transit gateway Connect peers that have been created on a transit gateway that's registered in your global network. You cannot associate a transit gateway Connect peer with more than one device and link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.transitGatewayConnectPeerAssociations.associateTransitGatewayConnectPeer({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type AssociateTransitGatewayConnectPeerResponse
} catch (err) {
  // TODO: Handle 'err' of type TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transitGatewayConnectPeerAssociations
  .associateTransitGatewayConnectPeer({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateTransitGatewayConnectPeerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksTransitGatewayConnectPeerAssociationsRequest](src/models/global-networks-transit-gateway-connect-peer-associations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transitGatewayConnectPeerAssociations.associateTransitGatewayConnectPeer(request)`

- **OnSuccess**: <code>[AssociateTransitGatewayConnectPeerResponse](src/models/associate-transit-gateway-connect-peer-response.ts)</code>
- **OnError**: throws <code>[TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerError](src/resources/transit-gateway-connect-peer-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transitGatewayConnectPeerAssociations.associateTransitGatewayConnectPeer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateTransitGatewayConnectPeerResponse, TransitGatewayConnectPeerAssociations.AssociateTransitGatewayConnectPeerError&gt;</code>, with `result.value` of type <code>[AssociateTransitGatewayConnectPeerResponse](src/models/associate-transit-gateway-connect-peer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateTransitGatewayConnectPeer(request: TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerRequest, options?: RequestOptions): ApiPromise&lt;DisassociateTransitGatewayConnectPeerResponse, TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a transit gateway Connect peer from a device and link.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.transitGatewayConnectPeerAssociations.disassociateTransitGatewayConnectPeer({
    globalNetworkId: "some example string",
    transitGatewayConnectPeerArn: "some example string",
  });
  // TODO: Handle 'response' of type DisassociateTransitGatewayConnectPeerResponse
} catch (err) {
  // TODO: Handle 'err' of type TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transitGatewayConnectPeerAssociations
  .disassociateTransitGatewayConnectPeer({
    globalNetworkId: "some example string",
    transitGatewayConnectPeerArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateTransitGatewayConnectPeerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>transitGatewayConnectPeerArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the transit gateway Connect peer. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transitGatewayConnectPeerAssociations.disassociateTransitGatewayConnectPeer(request)`

- **OnSuccess**: <code>[DisassociateTransitGatewayConnectPeerResponse](src/models/disassociate-transit-gateway-connect-peer-response.ts)</code>
- **OnError**: throws <code>[TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerError](src/resources/transit-gateway-connect-peer-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transitGatewayConnectPeerAssociations.disassociateTransitGatewayConnectPeer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateTransitGatewayConnectPeerResponse, TransitGatewayConnectPeerAssociations.DisassociateTransitGatewayConnectPeerError&gt;</code>, with `result.value` of type <code>[DisassociateTransitGatewayConnectPeerResponse](src/models/disassociate-transit-gateway-connect-peer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTransitGatewayConnectPeerAssociations(request: TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsRequest, options?: RequestOptions): ApiPromise&lt;GetTransitGatewayConnectPeerAssociationsResponse, TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about one or more of your transit gateway Connect peer associations in a global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.transitGatewayConnectPeerAssociations.getTransitGatewayConnectPeerAssociations({
      globalNetworkId: "some example string",
    });
  // TODO: Handle 'response' of type GetTransitGatewayConnectPeerAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transitGatewayConnectPeerAssociations
  .getTransitGatewayConnectPeerAssociations({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTransitGatewayConnectPeerAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>transitGatewayConnectPeerArns?</code> | <code>string[]</code> | One or more transit gateway Connect peer Amazon Resource Names (ARNs). |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transitGatewayConnectPeerAssociations.getTransitGatewayConnectPeerAssociations(request)`

- **OnSuccess**: <code>[GetTransitGatewayConnectPeerAssociationsResponse](src/models/get-transit-gateway-connect-peer-associations-response.ts)</code>
- **OnError**: throws <code>[TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsError](src/resources/transit-gateway-connect-peer-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transitGatewayConnectPeerAssociations.getTransitGatewayConnectPeerAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTransitGatewayConnectPeerAssociationsResponse, TransitGatewayConnectPeerAssociations.GetTransitGatewayConnectPeerAssociationsError&gt;</code>, with `result.value` of type <code>[GetTransitGatewayConnectPeerAssociationsResponse](src/models/get-transit-gateway-connect-peer-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TransitGatewayRegistrations

> Source: [TransitGatewayRegistrations](src/resources/transit-gateway-registrations.ts)

<details>
<summary><code>deregisterTransitGateway(request: TransitGatewayRegistrations.DeregisterTransitGatewayRequest, options?: RequestOptions): ApiPromise&lt;DeregisterTransitGatewayResponse, TransitGatewayRegistrations.DeregisterTransitGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters a transit gateway from your global network. This action does not delete your transit gateway, or modify any of its attachments. This action removes any customer gateway associations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.transitGatewayRegistrations.deregisterTransitGateway({
    globalNetworkId: "some example string",
    transitGatewayArn: "some example string",
  });
  // TODO: Handle 'response' of type DeregisterTransitGatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type TransitGatewayRegistrations.DeregisterTransitGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transitGatewayRegistrations
  .deregisterTransitGateway({
    globalNetworkId: "some example string",
    transitGatewayArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeregisterTransitGatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>transitGatewayArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the transit gateway. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transitGatewayRegistrations.deregisterTransitGateway(request)`

- **OnSuccess**: <code>[DeregisterTransitGatewayResponse](src/models/deregister-transit-gateway-response.ts)</code>
- **OnError**: throws <code>[TransitGatewayRegistrations.DeregisterTransitGatewayError](src/resources/transit-gateway-registrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transitGatewayRegistrations.deregisterTransitGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeregisterTransitGatewayResponse, TransitGatewayRegistrations.DeregisterTransitGatewayError&gt;</code>, with `result.value` of type <code>[DeregisterTransitGatewayResponse](src/models/deregister-transit-gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTransitGatewayRegistrations(request: TransitGatewayRegistrations.GetTransitGatewayRegistrationsRequest, options?: RequestOptions): ApiPromise&lt;GetTransitGatewayRegistrationsResponse, TransitGatewayRegistrations.GetTransitGatewayRegistrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the transit gateway registrations in a specified global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.transitGatewayRegistrations.getTransitGatewayRegistrations({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type GetTransitGatewayRegistrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type TransitGatewayRegistrations.GetTransitGatewayRegistrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transitGatewayRegistrations
  .getTransitGatewayRegistrations({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTransitGatewayRegistrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>transitGatewayArns?</code> | <code>string[]</code> | The Amazon Resource Names (ARNs) of one or more transit gateways. The maximum is 10. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. |
| <code>nextToken?</code> | <code>string</code> | The token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transitGatewayRegistrations.getTransitGatewayRegistrations(request)`

- **OnSuccess**: <code>[GetTransitGatewayRegistrationsResponse](src/models/get-transit-gateway-registrations-response.ts)</code>
- **OnError**: throws <code>[TransitGatewayRegistrations.GetTransitGatewayRegistrationsError](src/resources/transit-gateway-registrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transitGatewayRegistrations.getTransitGatewayRegistrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTransitGatewayRegistrationsResponse, TransitGatewayRegistrations.GetTransitGatewayRegistrationsError&gt;</code>, with `result.value` of type <code>[GetTransitGatewayRegistrationsResponse](src/models/get-transit-gateway-registrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerTransitGateway(request: TransitGatewayRegistrations.RegisterTransitGatewayRequest, options?: RequestOptions): ApiPromise&lt;RegisterTransitGatewayResponse, TransitGatewayRegistrations.RegisterTransitGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a transit gateway in your global network. Not all Regions support transit gateways for global networks. For a list of the supported Regions, see Region Availability in the Amazon Web Services Transit Gateways for Global Networks User Guide. The transit gateway can be in any of the supported Amazon Web Services Regions, but it must be owned by the same Amazon Web Services account that owns the global network. You cannot register a transit gateway in more than one global network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.transitGatewayRegistrations.registerTransitGateway({
    globalNetworkId: "some example string",
  });
  // TODO: Handle 'response' of type RegisterTransitGatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type TransitGatewayRegistrations.RegisterTransitGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transitGatewayRegistrations
  .registerTransitGateway({ globalNetworkId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterTransitGatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>globalNetworkId</code> | <code>string</code> | The ID of the global network. |
| <code>body?</code> | <code>[GlobalNetworksTransitGatewayRegistrationsRequest](src/models/global-networks-transit-gateway-registrations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transitGatewayRegistrations.registerTransitGateway(request)`

- **OnSuccess**: <code>[RegisterTransitGatewayResponse](src/models/register-transit-gateway-response.ts)</code>
- **OnError**: throws <code>[TransitGatewayRegistrations.RegisterTransitGatewayError](src/resources/transit-gateway-registrations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transitGatewayRegistrations.registerTransitGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterTransitGatewayResponse, TransitGatewayRegistrations.RegisterTransitGatewayError&gt;</code>, with `result.value` of type <code>[RegisterTransitGatewayResponse](src/models/register-transit-gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VpcAttachments

> Source: [VpcAttachments](src/resources/vpc-attachments.ts)

<details>
<summary><code>createVpcAttachment(request?: VpcAttachments.CreateVpcAttachmentRequest, options?: RequestOptions): ApiPromise&lt;CreateVpcAttachmentResponse, VpcAttachments.CreateVpcAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a VPC attachment on an edge location of a core network.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpcAttachments.createVpcAttachment();
  // TODO: Handle 'response' of type CreateVpcAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type VpcAttachments.CreateVpcAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpcAttachments.createVpcAttachment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateVpcAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[VpcAttachmentsRequest](src/models/vpc-attachments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpcAttachments.createVpcAttachment(request)`

- **OnSuccess**: <code>[CreateVpcAttachmentResponse](src/models/create-vpc-attachment-response.ts)</code>
- **OnError**: throws <code>[VpcAttachments.CreateVpcAttachmentError](src/resources/vpc-attachments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpcAttachments.createVpcAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateVpcAttachmentResponse, VpcAttachments.CreateVpcAttachmentError&gt;</code>, with `result.value` of type <code>[CreateVpcAttachmentResponse](src/models/create-vpc-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVpcAttachment(request: VpcAttachments.GetVpcAttachmentRequest, options?: RequestOptions): ApiPromise&lt;GetVpcAttachmentResponse, VpcAttachments.GetVpcAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a VPC attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpcAttachments.getVpcAttachment({ attachmentId: "some example string" });
  // TODO: Handle 'response' of type GetVpcAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type VpcAttachments.GetVpcAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpcAttachments
  .getVpcAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetVpcAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the attachment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpcAttachments.getVpcAttachment(request)`

- **OnSuccess**: <code>[GetVpcAttachmentResponse](src/models/get-vpc-attachment-response.ts)</code>
- **OnError**: throws <code>[VpcAttachments.GetVpcAttachmentError](src/resources/vpc-attachments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpcAttachments.getVpcAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetVpcAttachmentResponse, VpcAttachments.GetVpcAttachmentError&gt;</code>, with `result.value` of type <code>[GetVpcAttachmentResponse](src/models/get-vpc-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVpcAttachment(request: VpcAttachments.UpdateVpcAttachmentRequest, options?: RequestOptions): ApiPromise&lt;UpdateVpcAttachmentResponse, VpcAttachments.UpdateVpcAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a VPC attachment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vpcAttachments.updateVpcAttachment({ attachmentId: "some example string" });
  // TODO: Handle 'response' of type UpdateVpcAttachmentResponse
} catch (err) {
  // TODO: Handle 'err' of type VpcAttachments.UpdateVpcAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpcAttachments
  .updateVpcAttachment({ attachmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateVpcAttachmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>attachmentId</code> | <code>string</code> | The ID of the attachment. |
| <code>body?</code> | <code>[VpcAttachmentsRequestUpdateVpcAttachment](src/models/vpc-attachments-request-update-vpc-attachment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpcAttachments.updateVpcAttachment(request)`

- **OnSuccess**: <code>[UpdateVpcAttachmentResponse](src/models/update-vpc-attachment-response.ts)</code>
- **OnError**: throws <code>[VpcAttachments.UpdateVpcAttachmentError](src/resources/vpc-attachments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpcAttachments.updateVpcAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateVpcAttachmentResponse, VpcAttachments.UpdateVpcAttachmentError&gt;</code>, with `result.value` of type <code>[UpdateVpcAttachmentResponse](src/models/update-vpc-attachment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudWanError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

