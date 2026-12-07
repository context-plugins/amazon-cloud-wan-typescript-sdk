import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ConnectPeerAssociations } from "./resources/connect-peer-associations.js";
import { ConnectPeers } from "./resources/connect-peers.js";
import { Connections } from "./resources/connections.js";
import { CoreNetworks } from "./resources/core-networks.js";
import { CustomerGatewayAssociations } from "./resources/customer-gateway-associations.js";
import { Devices } from "./resources/devices.js";
import { DirectConnectGatewayAttachments } from "./resources/direct-connect-gateway-attachments.js";
import { GlobalNetworks } from "./resources/global-networks.js";
import { LinkAssociations } from "./resources/link-associations.js";
import { Links } from "./resources/links.js";
import { Operations } from "./resources/operations.js";
import { ResourcePolicy } from "./resources/resource-policy.js";
import { Sites } from "./resources/sites.js";
import { Tags } from "./resources/tags.js";
import { TransitGatewayConnectPeerAssociations } from "./resources/transit-gateway-connect-peer-associations.js";
import { TransitGatewayRegistrations } from "./resources/transit-gateway-registrations.js";
import { VpcAttachments } from "./resources/vpc-attachments.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Network Manager. 3 operation(s).
 */
export class AmazonCloudWanClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #connectPeerAssociations?: ConnectPeerAssociations;
  #connectPeers?: ConnectPeers;
  #connections?: Connections;
  #coreNetworks?: CoreNetworks;
  #customerGatewayAssociations?: CustomerGatewayAssociations;
  #devices?: Devices;
  #directConnectGatewayAttachments?: DirectConnectGatewayAttachments;
  #globalNetworks?: GlobalNetworks;
  #linkAssociations?: LinkAssociations;
  #links?: Links;
  #operations?: Operations;
  #resourcePolicy?: ResourcePolicy;
  #sites?: Sites;
  #tags?: Tags;
  #transitGatewayConnectPeerAssociations?: TransitGatewayConnectPeerAssociations;
  #transitGatewayRegistrations?: TransitGatewayRegistrations;
  #vpcAttachments?: VpcAttachments;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CLOUD_WAN_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCloudWanClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get connectPeerAssociations(): ConnectPeerAssociations {
    return (this.#connectPeerAssociations ??= new ConnectPeerAssociations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get connectPeers(): ConnectPeers {
    return (this.#connectPeers ??= new ConnectPeers(this.#rawClient, this.#servers, this.#auth));
  }

  get connections(): Connections {
    return (this.#connections ??= new Connections(this.#rawClient, this.#servers, this.#auth));
  }

  get coreNetworks(): CoreNetworks {
    return (this.#coreNetworks ??= new CoreNetworks(this.#rawClient, this.#servers, this.#auth));
  }

  get customerGatewayAssociations(): CustomerGatewayAssociations {
    return (this.#customerGatewayAssociations ??= new CustomerGatewayAssociations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get devices(): Devices {
    return (this.#devices ??= new Devices(this.#rawClient, this.#servers, this.#auth));
  }

  get directConnectGatewayAttachments(): DirectConnectGatewayAttachments {
    return (this.#directConnectGatewayAttachments ??= new DirectConnectGatewayAttachments(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get globalNetworks(): GlobalNetworks {
    return (this.#globalNetworks ??= new GlobalNetworks(this.#rawClient, this.#servers, this.#auth));
  }

  get linkAssociations(): LinkAssociations {
    return (this.#linkAssociations ??= new LinkAssociations(this.#rawClient, this.#servers, this.#auth));
  }

  get links(): Links {
    return (this.#links ??= new Links(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get resourcePolicy(): ResourcePolicy {
    return (this.#resourcePolicy ??= new ResourcePolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get sites(): Sites {
    return (this.#sites ??= new Sites(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get transitGatewayConnectPeerAssociations(): TransitGatewayConnectPeerAssociations {
    return (this.#transitGatewayConnectPeerAssociations ??= new TransitGatewayConnectPeerAssociations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get transitGatewayRegistrations(): TransitGatewayRegistrations {
    return (this.#transitGatewayRegistrations ??= new TransitGatewayRegistrations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get vpcAttachments(): VpcAttachments {
    return (this.#vpcAttachments ??= new VpcAttachments(this.#rawClient, this.#servers, this.#auth));
  }
}
