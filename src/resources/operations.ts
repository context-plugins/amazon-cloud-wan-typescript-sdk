import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  acceptAttachmentResponseSchema,
  type AcceptAttachmentResponse,
} from "../models/accept-attachment-response.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  aliasGetCoreNetworkPolicySchema,
  type AliasGetCoreNetworkPolicy,
} from "../models/alias-get-core-network-policy.js";
import {
  attachmentTypeListAttachmentsSchema,
  type AttachmentTypeListAttachments,
} from "../models/attachment-type-list-attachments.js";
import {
  attachmentsNatConfigurationRequestSchema,
  type AttachmentsNatConfigurationRequest,
} from "../models/attachments-nat-configuration-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  connectAttachmentsRequestSchema,
  type ConnectAttachmentsRequest,
} from "../models/connect-attachments-request.js";
import {
  coreNetworkPolicyExceptionSchema,
  type CoreNetworkPolicyException,
} from "../models/core-network-policy-exception.js";
import {
  coreNetworksCoreNetworkPolicyRequestSchema,
  type CoreNetworksCoreNetworkPolicyRequest,
} from "../models/core-networks-core-network-policy-request.js";
import {
  coreNetworksCoreNetworkRoutingInformationRequestSchema,
  type CoreNetworksCoreNetworkRoutingInformationRequest,
} from "../models/core-networks-core-network-routing-information-request.js";
import {
  createConnectAttachmentResponseSchema,
  type CreateConnectAttachmentResponse,
} from "../models/create-connect-attachment-response.js";
import {
  createCoreNetworkPrefixListAssociationResponseSchema,
  type CreateCoreNetworkPrefixListAssociationResponse,
} from "../models/create-core-network-prefix-list-association-response.js";
import {
  createSiteToSiteVpnAttachmentResponseSchema,
  type CreateSiteToSiteVpnAttachmentResponse,
} from "../models/create-site-to-site-vpn-attachment-response.js";
import {
  createTransitGatewayPeeringResponseSchema,
  type CreateTransitGatewayPeeringResponse,
} from "../models/create-transit-gateway-peering-response.js";
import {
  createTransitGatewayRouteTableAttachmentResponseSchema,
  type CreateTransitGatewayRouteTableAttachmentResponse,
} from "../models/create-transit-gateway-route-table-attachment-response.js";
import {
  deleteAttachmentResponseSchema,
  type DeleteAttachmentResponse,
} from "../models/delete-attachment-response.js";
import {
  deleteCoreNetworkPolicyVersionResponseSchema,
  type DeleteCoreNetworkPolicyVersionResponse,
} from "../models/delete-core-network-policy-version-response.js";
import {
  deletePeeringResponseSchema,
  type DeletePeeringResponse,
} from "../models/delete-peering-response.js";
import {
  getConnectAttachmentResponseSchema,
  type GetConnectAttachmentResponse,
} from "../models/get-connect-attachment-response.js";
import {
  getCoreNetworkChangeEventsResponseSchema,
  type GetCoreNetworkChangeEventsResponse,
} from "../models/get-core-network-change-events-response.js";
import {
  getCoreNetworkChangeSetResponseSchema,
  type GetCoreNetworkChangeSetResponse,
} from "../models/get-core-network-change-set-response.js";
import {
  getCoreNetworkPolicyResponseSchema,
  type GetCoreNetworkPolicyResponse,
} from "../models/get-core-network-policy-response.js";
import {
  getNetworkResourceCountsResponseSchema,
  type GetNetworkResourceCountsResponse,
} from "../models/get-network-resource-counts-response.js";
import {
  getNetworkResourceRelationshipsResponseSchema,
  type GetNetworkResourceRelationshipsResponse,
} from "../models/get-network-resource-relationships-response.js";
import {
  getNetworkResourcesResponseSchema,
  type GetNetworkResourcesResponse,
} from "../models/get-network-resources-response.js";
import {
  getNetworkRoutesResponseSchema,
  type GetNetworkRoutesResponse,
} from "../models/get-network-routes-response.js";
import {
  getNetworkTelemetryResponseSchema,
  type GetNetworkTelemetryResponse,
} from "../models/get-network-telemetry-response.js";
import {
  getRouteAnalysisResponseSchema,
  type GetRouteAnalysisResponse,
} from "../models/get-route-analysis-response.js";
import {
  getSiteToSiteVpnAttachmentResponseSchema,
  type GetSiteToSiteVpnAttachmentResponse,
} from "../models/get-site-to-site-vpn-attachment-response.js";
import {
  getTransitGatewayPeeringResponseSchema,
  type GetTransitGatewayPeeringResponse,
} from "../models/get-transit-gateway-peering-response.js";
import {
  getTransitGatewayRouteTableAttachmentResponseSchema,
  type GetTransitGatewayRouteTableAttachmentResponse,
} from "../models/get-transit-gateway-route-table-attachment-response.js";
import {
  globalNetworksNetworkResourcesMetadataRequestSchema,
  type GlobalNetworksNetworkResourcesMetadataRequest,
} from "../models/global-networks-network-resources-metadata-request.js";
import {
  globalNetworksNetworkRoutesRequestSchema,
  type GlobalNetworksNetworkRoutesRequest,
} from "../models/global-networks-network-routes-request.js";
import {
  globalNetworksRouteAnalysesRequestSchema,
  type GlobalNetworksRouteAnalysesRequest,
} from "../models/global-networks-route-analyses-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAttachmentNatConfigurationsResponseSchema,
  type ListAttachmentNatConfigurationsResponse,
} from "../models/list-attachment-nat-configurations-response.js";
import {
  listAttachmentRoutingPolicyAssociationsResponseSchema,
  type ListAttachmentRoutingPolicyAssociationsResponse,
} from "../models/list-attachment-routing-policy-associations-response.js";
import {
  listAttachmentsResponseSchema,
  type ListAttachmentsResponse,
} from "../models/list-attachments-response.js";
import {
  listCoreNetworkPolicyVersionsResponseSchema,
  type ListCoreNetworkPolicyVersionsResponse,
} from "../models/list-core-network-policy-versions-response.js";
import {
  listCoreNetworkPrefixListAssociationsResponseSchema,
  type ListCoreNetworkPrefixListAssociationsResponse,
} from "../models/list-core-network-prefix-list-associations-response.js";
import {
  listCoreNetworkRoutingInformationResponseSchema,
  type ListCoreNetworkRoutingInformationResponse,
} from "../models/list-core-network-routing-information-response.js";
import {
  listOrganizationServiceAccessStatusResponseSchema,
  type ListOrganizationServiceAccessStatusResponse,
} from "../models/list-organization-service-access-status-response.js";
import { listPeeringsResponseSchema, type ListPeeringsResponse } from "../models/list-peerings-response.js";
import {
  natConfigurationsRequestSchema,
  type NatConfigurationsRequest,
} from "../models/nat-configurations-request.js";
import {
  organizationsServiceAccessRequestSchema,
  type OrganizationsServiceAccessRequest,
} from "../models/organizations-service-access-request.js";
import {
  peeringTypeListPeeringsSchema,
  type PeeringTypeListPeerings,
} from "../models/peering-type-list-peerings.js";
import { prefixListRequestSchema, type PrefixListRequest } from "../models/prefix-list-request.js";
import {
  putAttachmentRoutingPolicyLabelResponseSchema,
  type PutAttachmentRoutingPolicyLabelResponse,
} from "../models/put-attachment-routing-policy-label-response.js";
import {
  putCoreNetworkPolicyResponseSchema,
  type PutCoreNetworkPolicyResponse,
} from "../models/put-core-network-policy-response.js";
import {
  rejectAttachmentResponseSchema,
  type RejectAttachmentResponse,
} from "../models/reject-attachment-response.js";
import {
  removeAttachmentRoutingPolicyLabelResponseSchema,
  type RemoveAttachmentRoutingPolicyLabelResponse,
} from "../models/remove-attachment-routing-policy-label-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  restoreCoreNetworkPolicyVersionResponseSchema,
  type RestoreCoreNetworkPolicyVersionResponse,
} from "../models/restore-core-network-policy-version-response.js";
import {
  routingPolicyLabelRequestSchema,
  type RoutingPolicyLabelRequest,
} from "../models/routing-policy-label-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  siteToSiteVpnAttachmentsRequestSchema,
  type SiteToSiteVpnAttachmentsRequest,
} from "../models/site-to-site-vpn-attachments-request.js";
import {
  startOrganizationServiceAccessUpdateResponseSchema,
  type StartOrganizationServiceAccessUpdateResponse,
} from "../models/start-organization-service-access-update-response.js";
import {
  startRouteAnalysisResponseSchema,
  type StartRouteAnalysisResponse,
} from "../models/start-route-analysis-response.js";
import { stateListAttachmentsSchema, type StateListAttachments } from "../models/state-list-attachments.js";
import { stateListPeeringsSchema, type StateListPeerings } from "../models/state-list-peerings.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  transitGatewayPeeringsRequestSchema,
  type TransitGatewayPeeringsRequest,
} from "../models/transit-gateway-peerings-request.js";
import {
  transitGatewayRouteTableAttachmentsRequestSchema,
  type TransitGatewayRouteTableAttachmentsRequest,
} from "../models/transit-gateway-route-table-attachments-request.js";
import {
  updateAttachmentNatConfigurationResponseSchema,
  type UpdateAttachmentNatConfigurationResponse,
} from "../models/update-attachment-nat-configuration-response.js";
import {
  updateNetworkResourceMetadataResponseSchema,
  type UpdateNetworkResourceMetadataResponse,
} from "../models/update-network-resource-metadata-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Attachment
   *
   * @remarks
   * Accepts a core network attachment request. Once the attachment request is accepted by a core
   * network owner, the attachment is created and connected to a core network.
   *
   * @returns Success
   *
   * @throws {@link Operations.AcceptAttachmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptAttachment(
    request: Operations.AcceptAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<AcceptAttachmentResponse, Operations.AcceptAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/attachments/{AttachmentId}/accept"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: acceptAttachmentResponseSchema },
        errorFactory: Operations.AcceptAttachmentError,
      },
      options,
    );
  }

  /**
   * Create Connect Attachment
   *
   * @remarks
   * Creates a core network Connect attachment from a specified core network attachment. A core
   * network Connect attachment is a GRE-based tunnel attachment that you can use to establish a
   * connection between a core network and an appliance. A core network Connect attachment uses an
   * existing VPC attachment as the underlying transport mechanism.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateConnectAttachmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConnectAttachment(
    request: Operations.CreateConnectAttachmentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateConnectAttachmentResponse, Operations.CreateConnectAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/connect-attachments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => connectAttachmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConnectAttachmentResponseSchema },
        errorFactory: Operations.CreateConnectAttachmentError,
      },
      options,
    );
  }

  /**
   * Create Core Network Prefix List Association
   *
   * @remarks
   * Creates an association between a core network and a prefix list for routing control.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateCoreNetworkPrefixListAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCoreNetworkPrefixListAssociation(
    request: Operations.CreateCoreNetworkPrefixListAssociationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateCoreNetworkPrefixListAssociationResponse,
    Operations.CreateCoreNetworkPrefixListAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prefix-list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prefixListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCoreNetworkPrefixListAssociationResponseSchema },
        errorFactory: Operations.CreateCoreNetworkPrefixListAssociationError,
      },
      options,
    );
  }

  /**
   * Create Site To Site Vpn Attachment
   *
   * @remarks
   * Creates an Amazon Web Services site-to-site VPN attachment on an edge location of a core
   * network.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateSiteToSiteVpnAttachmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSiteToSiteVpnAttachment(
    request: Operations.CreateSiteToSiteVpnAttachmentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSiteToSiteVpnAttachmentResponse, Operations.CreateSiteToSiteVpnAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/site-to-site-vpn-attachments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => siteToSiteVpnAttachmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSiteToSiteVpnAttachmentResponseSchema },
        errorFactory: Operations.CreateSiteToSiteVpnAttachmentError,
      },
      options,
    );
  }

  /**
   * Create Transit Gateway Peering
   *
   * @remarks
   * Creates a transit gateway peering connection.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateTransitGatewayPeeringError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayPeering(
    request: Operations.CreateTransitGatewayPeeringRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateTransitGatewayPeeringResponse, Operations.CreateTransitGatewayPeeringError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/transit-gateway-peerings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => transitGatewayPeeringsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createTransitGatewayPeeringResponseSchema },
        errorFactory: Operations.CreateTransitGatewayPeeringError,
      },
      options,
    );
  }

  /**
   * Create Transit Gateway Route Table Attachment
   *
   * @remarks
   * Creates a transit gateway route table attachment.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateTransitGatewayRouteTableAttachmentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayRouteTableAttachment(
    request: Operations.CreateTransitGatewayRouteTableAttachmentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateTransitGatewayRouteTableAttachmentResponse,
    Operations.CreateTransitGatewayRouteTableAttachmentError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/transit-gateway-route-table-attachments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => transitGatewayRouteTableAttachmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createTransitGatewayRouteTableAttachmentResponseSchema },
        errorFactory: Operations.CreateTransitGatewayRouteTableAttachmentError,
      },
      options,
    );
  }

  /**
   * Delete Attachment
   *
   * @remarks
   * Deletes an attachment. Supports all attachment types.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteAttachmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAttachment(
    request: Operations.DeleteAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteAttachmentResponse, Operations.DeleteAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/attachments/{AttachmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteAttachmentResponseSchema },
        errorFactory: Operations.DeleteAttachmentError,
      },
      options,
    );
  }

  /**
   * Delete Core Network Policy Version
   *
   * @remarks
   * Deletes a policy version from a core network. You can't delete the current LIVE policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteCoreNetworkPolicyVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCoreNetworkPolicyVersion(
    request: Operations.DeleteCoreNetworkPolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteCoreNetworkPolicyVersionResponse, Operations.DeleteCoreNetworkPolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/core-networks/{CoreNetworkId}/core-network-policy-versions/{PolicyVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() },
          { name: "PolicyVersionId", value: request.policyVersionId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteCoreNetworkPolicyVersionResponseSchema },
        errorFactory: Operations.DeleteCoreNetworkPolicyVersionError,
      },
      options,
    );
  }

  /**
   * Delete Peering
   *
   * @remarks
   * Deletes an existing peering connection.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeletePeeringError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePeering(
    request: Operations.DeletePeeringRequest,
    options?: RequestOptions,
  ): ApiPromise<DeletePeeringResponse, Operations.DeletePeeringError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/peerings/{PeeringId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PeeringId", value: request.peeringId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePeeringResponseSchema },
        errorFactory: Operations.DeletePeeringError,
      },
      options,
    );
  }

  /**
   * Execute Core Network Change Set
   *
   * @remarks
   * Executes a change set on your core network. Deploys changes globally based on the policy
   * submitted..
   *
   * @returns Success
   *
   * @throws {@link Operations.ExecuteCoreNetworkChangeSetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeCoreNetworkChangeSet(
    request: Operations.ExecuteCoreNetworkChangeSetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.ExecuteCoreNetworkChangeSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/core-networks/{CoreNetworkId}/core-network-change-sets/{PolicyVersionId}/execute",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() },
          { name: "PolicyVersionId", value: request.policyVersionId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.ExecuteCoreNetworkChangeSetError,
      },
      options,
    );
  }

  /**
   * Get Connect Attachment
   *
   * @remarks
   * Returns information about a core network Connect attachment.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetConnectAttachmentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnectAttachment(
    request: Operations.GetConnectAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectAttachmentResponse, Operations.GetConnectAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/connect-attachments/{AttachmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectAttachmentResponseSchema },
        errorFactory: Operations.GetConnectAttachmentError,
      },
      options,
    );
  }

  /**
   * Get Core Network Change Events
   *
   * @remarks
   * Returns information about a core network change event.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCoreNetworkChangeEventsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCoreNetworkChangeEvents(
    request: Operations.GetCoreNetworkChangeEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCoreNetworkChangeEventsResponse, Operations.GetCoreNetworkChangeEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/core-networks/{CoreNetworkId}/core-network-change-events/{PolicyVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() },
          { name: "PolicyVersionId", value: request.policyVersionId, schema: s.int() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCoreNetworkChangeEventsResponseSchema },
        errorFactory: Operations.GetCoreNetworkChangeEventsError,
      },
      options,
    );
  }

  /**
   * Get Core Network Change Set
   *
   * @remarks
   * Returns a change set between the LIVE core network policy and a submitted policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCoreNetworkChangeSetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCoreNetworkChangeSet(
    request: Operations.GetCoreNetworkChangeSetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCoreNetworkChangeSetResponse, Operations.GetCoreNetworkChangeSetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/core-networks/{CoreNetworkId}/core-network-change-sets/{PolicyVersionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() },
          { name: "PolicyVersionId", value: request.policyVersionId, schema: s.int() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCoreNetworkChangeSetResponseSchema },
        errorFactory: Operations.GetCoreNetworkChangeSetError,
      },
      options,
    );
  }

  /**
   * Get Core Network Policy
   *
   * @remarks
   * Returns details about a core network policy. You can get details about your current live policy
   * or any previous policy version.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCoreNetworkPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCoreNetworkPolicy(
    request: Operations.GetCoreNetworkPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCoreNetworkPolicyResponse, Operations.GetCoreNetworkPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/core-networks/{CoreNetworkId}/core-network-policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() }],
        query: [
          { name: "policyVersionId", value: request.policyVersionId, schema: s.optional(s.int()) },
          {
            name: "alias",
            value: request.alias,
            schema: s.optional(s.lazy(() => aliasGetCoreNetworkPolicySchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCoreNetworkPolicyResponseSchema },
        errorFactory: Operations.GetCoreNetworkPolicyError,
      },
      options,
    );
  }

  /**
   * Get Network Resource Counts
   *
   * @remarks
   * Gets the count of network resources, by resource type, for the specified global network.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetNetworkResourceCountsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNetworkResourceCounts(
    request: Operations.GetNetworkResourceCountsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetNetworkResourceCountsResponse, Operations.GetNetworkResourceCountsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/network-resource-count"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "resourceType", value: request.resourceType, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getNetworkResourceCountsResponseSchema },
        errorFactory: Operations.GetNetworkResourceCountsError,
      },
      options,
    );
  }

  /**
   * Get Network Resource Relationships
   *
   * @remarks
   * Gets the network resource relationships for the specified global network.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetNetworkResourceRelationshipsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNetworkResourceRelationships(
    request: Operations.GetNetworkResourceRelationshipsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetNetworkResourceRelationshipsResponse, Operations.GetNetworkResourceRelationshipsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/network-resource-relationships",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "coreNetworkId", value: request.coreNetworkId, schema: s.optional(s.string()) },
          {
            name: "registeredGatewayArn",
            value: request.registeredGatewayArn,
            schema: s.optional(s.string()),
          },
          { name: "awsRegion", value: request.awsRegion, schema: s.optional(s.string()) },
          { name: "accountId", value: request.accountId, schema: s.optional(s.string()) },
          { name: "resourceType", value: request.resourceType, schema: s.optional(s.string()) },
          { name: "resourceArn", value: request.resourceArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getNetworkResourceRelationshipsResponseSchema },
        errorFactory: Operations.GetNetworkResourceRelationshipsError,
      },
      options,
    );
  }

  /**
   * Get Network Resources
   *
   * @remarks
   * Describes the network resources for the specified global network. The results include
   * information from the corresponding Describe call for the resource, minus any sensitive
   * information such as pre-shared keys.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetNetworkResourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNetworkResources(
    request: Operations.GetNetworkResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetNetworkResourcesResponse, Operations.GetNetworkResourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/network-resources"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "coreNetworkId", value: request.coreNetworkId, schema: s.optional(s.string()) },
          {
            name: "registeredGatewayArn",
            value: request.registeredGatewayArn,
            schema: s.optional(s.string()),
          },
          { name: "awsRegion", value: request.awsRegion, schema: s.optional(s.string()) },
          { name: "accountId", value: request.accountId, schema: s.optional(s.string()) },
          { name: "resourceType", value: request.resourceType, schema: s.optional(s.string()) },
          { name: "resourceArn", value: request.resourceArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getNetworkResourcesResponseSchema },
        errorFactory: Operations.GetNetworkResourcesError,
      },
      options,
    );
  }

  /**
   * Get Network Routes
   *
   * @remarks
   * Gets the network routes of the specified global network.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetNetworkRoutesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNetworkRoutes(
    request: Operations.GetNetworkRoutesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetNetworkRoutesResponse, Operations.GetNetworkRoutesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/network-routes"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksNetworkRoutesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getNetworkRoutesResponseSchema },
        errorFactory: Operations.GetNetworkRoutesError,
      },
      options,
    );
  }

  /**
   * Get Network Telemetry
   *
   * @remarks
   * Gets the network telemetry of the specified global network.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetNetworkTelemetryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getNetworkTelemetry(
    request: Operations.GetNetworkTelemetryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetNetworkTelemetryResponse, Operations.GetNetworkTelemetryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/network-telemetry"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [
          { name: "coreNetworkId", value: request.coreNetworkId, schema: s.optional(s.string()) },
          {
            name: "registeredGatewayArn",
            value: request.registeredGatewayArn,
            schema: s.optional(s.string()),
          },
          { name: "awsRegion", value: request.awsRegion, schema: s.optional(s.string()) },
          { name: "accountId", value: request.accountId, schema: s.optional(s.string()) },
          { name: "resourceType", value: request.resourceType, schema: s.optional(s.string()) },
          { name: "resourceArn", value: request.resourceArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getNetworkTelemetryResponseSchema },
        errorFactory: Operations.GetNetworkTelemetryError,
      },
      options,
    );
  }

  /**
   * Get Route Analysis
   *
   * @remarks
   * Gets information about the specified route analysis.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRouteAnalysisError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRouteAnalysis(
    request: Operations.GetRouteAnalysisRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRouteAnalysisResponse, Operations.GetRouteAnalysisError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/route-analyses/{RouteAnalysisId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "RouteAnalysisId", value: request.routeAnalysisId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRouteAnalysisResponseSchema },
        errorFactory: Operations.GetRouteAnalysisError,
      },
      options,
    );
  }

  /**
   * Get Site To Site Vpn Attachment
   *
   * @remarks
   * Returns information about a site-to-site VPN attachment.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSiteToSiteVpnAttachmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSiteToSiteVpnAttachment(
    request: Operations.GetSiteToSiteVpnAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSiteToSiteVpnAttachmentResponse, Operations.GetSiteToSiteVpnAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/site-to-site-vpn-attachments/{AttachmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSiteToSiteVpnAttachmentResponseSchema },
        errorFactory: Operations.GetSiteToSiteVpnAttachmentError,
      },
      options,
    );
  }

  /**
   * Get Transit Gateway Peering
   *
   * @remarks
   * Returns information about a transit gateway peer.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTransitGatewayPeeringError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayPeering(
    request: Operations.GetTransitGatewayPeeringRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTransitGatewayPeeringResponse, Operations.GetTransitGatewayPeeringError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/transit-gateway-peerings/{PeeringId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PeeringId", value: request.peeringId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTransitGatewayPeeringResponseSchema },
        errorFactory: Operations.GetTransitGatewayPeeringError,
      },
      options,
    );
  }

  /**
   * Get Transit Gateway Route Table Attachment
   *
   * @remarks
   * Returns information about a transit gateway route table attachment.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTransitGatewayRouteTableAttachmentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayRouteTableAttachment(
    request: Operations.GetTransitGatewayRouteTableAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetTransitGatewayRouteTableAttachmentResponse,
    Operations.GetTransitGatewayRouteTableAttachmentError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/transit-gateway-route-table-attachments/{AttachmentId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTransitGatewayRouteTableAttachmentResponseSchema },
        errorFactory: Operations.GetTransitGatewayRouteTableAttachmentError,
      },
      options,
    );
  }

  /**
   * List Attachment Nat Configurations
   *
   * @remarks
   * Returns the NAT configurations of core network attachments. You must specify either a core
   * network ID or an attachment ID. Only the core network owner can list NAT configurations.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAttachmentNatConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAttachmentNatConfigurations(
    request: Operations.ListAttachmentNatConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAttachmentNatConfigurationsResponse, Operations.ListAttachmentNatConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/nat-configurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => natConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAttachmentNatConfigurationsResponseSchema },
        errorFactory: Operations.ListAttachmentNatConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Attachment Routing Policy Associations
   *
   * @remarks
   * Lists the routing policy associations for attachments in a core network.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAttachmentRoutingPolicyAssociationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAttachmentRoutingPolicyAssociations(
    request: Operations.ListAttachmentRoutingPolicyAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAttachmentRoutingPolicyAssociationsResponse,
    Operations.ListAttachmentRoutingPolicyAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/routing-policy-label/core-network/{CoreNetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() }],
        query: [
          { name: "attachmentId", value: request.attachmentId, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAttachmentRoutingPolicyAssociationsResponseSchema },
        errorFactory: Operations.ListAttachmentRoutingPolicyAssociationsError,
      },
      options,
    );
  }

  /**
   * List Attachments
   *
   * @remarks
   * Returns a list of core network attachments.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAttachmentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAttachments(
    request: Operations.ListAttachmentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAttachmentsResponse, Operations.ListAttachmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/attachments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "coreNetworkId", value: request.coreNetworkId, schema: s.optional(s.string()) },
          {
            name: "attachmentType",
            value: request.attachmentType,
            schema: s.optional(s.lazy(() => attachmentTypeListAttachmentsSchema)),
          },
          { name: "edgeLocation", value: request.edgeLocation, schema: s.optional(s.string()) },
          {
            name: "state",
            value: request.state,
            schema: s.optional(s.lazy(() => stateListAttachmentsSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAttachmentsResponseSchema },
        errorFactory: Operations.ListAttachmentsError,
      },
      options,
    );
  }

  /**
   * List Core Network Policy Versions
   *
   * @remarks
   * Returns a list of core network policy versions.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCoreNetworkPolicyVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCoreNetworkPolicyVersions(
    request: Operations.ListCoreNetworkPolicyVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCoreNetworkPolicyVersionsResponse, Operations.ListCoreNetworkPolicyVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/core-networks/{CoreNetworkId}/core-network-policy-versions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCoreNetworkPolicyVersionsResponseSchema },
        errorFactory: Operations.ListCoreNetworkPolicyVersionsError,
      },
      options,
    );
  }

  /**
   * List Core Network Prefix List Associations
   *
   * @remarks
   * Lists the prefix list associations for a core network.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCoreNetworkPrefixListAssociationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCoreNetworkPrefixListAssociations(
    request: Operations.ListCoreNetworkPrefixListAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListCoreNetworkPrefixListAssociationsResponse,
    Operations.ListCoreNetworkPrefixListAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prefix-list/core-network/{CoreNetworkId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() }],
        query: [
          { name: "prefixListArn", value: request.prefixListArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCoreNetworkPrefixListAssociationsResponseSchema },
        errorFactory: Operations.ListCoreNetworkPrefixListAssociationsError,
      },
      options,
    );
  }

  /**
   * List Core Network Routing Information
   *
   * @remarks
   * Lists routing information for a core network, including routes and their attributes.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCoreNetworkRoutingInformationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCoreNetworkRoutingInformation(
    request: Operations.ListCoreNetworkRoutingInformationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListCoreNetworkRoutingInformationResponse,
    Operations.ListCoreNetworkRoutingInformationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/core-networks/{CoreNetworkId}/core-network-routing-information"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => coreNetworksCoreNetworkRoutingInformationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCoreNetworkRoutingInformationResponseSchema },
        errorFactory: Operations.ListCoreNetworkRoutingInformationError,
      },
      options,
    );
  }

  /**
   * List Organization Service Access Status
   *
   * @remarks
   * Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon
   * Web Services Organization.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOrganizationServiceAccessStatus(
    request: Operations.ListOrganizationServiceAccessStatusRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOrganizationServiceAccessStatusResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/organizations/service-access"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOrganizationServiceAccessStatusResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Peerings
   *
   * @remarks
   * Lists the peerings for a core network.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPeeringsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPeerings(
    request: Operations.ListPeeringsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPeeringsResponse, Operations.ListPeeringsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/peerings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "coreNetworkId", value: request.coreNetworkId, schema: s.optional(s.string()) },
          {
            name: "peeringType",
            value: request.peeringType,
            schema: s.optional(s.lazy(() => peeringTypeListPeeringsSchema)),
          },
          { name: "edgeLocation", value: request.edgeLocation, schema: s.optional(s.string()) },
          { name: "state", value: request.state, schema: s.optional(s.lazy(() => stateListPeeringsSchema)) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPeeringsResponseSchema },
        errorFactory: Operations.ListPeeringsError,
      },
      options,
    );
  }

  /**
   * Put Attachment Routing Policy Label
   *
   * @remarks
   * Applies a routing policy label to an attachment for traffic routing decisions.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutAttachmentRoutingPolicyLabelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAttachmentRoutingPolicyLabel(
    request: Operations.PutAttachmentRoutingPolicyLabelRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PutAttachmentRoutingPolicyLabelResponse, Operations.PutAttachmentRoutingPolicyLabelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/routing-policy-label"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingPolicyLabelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putAttachmentRoutingPolicyLabelResponseSchema },
        errorFactory: Operations.PutAttachmentRoutingPolicyLabelError,
      },
      options,
    );
  }

  /**
   * Put Core Network Policy
   *
   * @remarks
   * Creates a new, immutable version of a core network policy. A subsequent change set is created
   * showing the differences between the LIVE policy and the submitted policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutCoreNetworkPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putCoreNetworkPolicy(
    request: Operations.PutCoreNetworkPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<PutCoreNetworkPolicyResponse, Operations.PutCoreNetworkPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/core-networks/{CoreNetworkId}/core-network-policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => coreNetworksCoreNetworkPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putCoreNetworkPolicyResponseSchema },
        errorFactory: Operations.PutCoreNetworkPolicyError,
      },
      options,
    );
  }

  /**
   * Reject Attachment
   *
   * @remarks
   * Rejects a core network attachment request.
   *
   * @returns Success
   *
   * @throws {@link Operations.RejectAttachmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectAttachment(
    request: Operations.RejectAttachmentRequest,
    options?: RequestOptions,
  ): ApiPromise<RejectAttachmentResponse, Operations.RejectAttachmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/attachments/{AttachmentId}/reject"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: rejectAttachmentResponseSchema },
        errorFactory: Operations.RejectAttachmentError,
      },
      options,
    );
  }

  /**
   * Remove Attachment Routing Policy Label
   *
   * @remarks
   * Removes a routing policy label from an attachment.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveAttachmentRoutingPolicyLabelError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeAttachmentRoutingPolicyLabel(
    request: Operations.RemoveAttachmentRoutingPolicyLabelRequest,
    options?: RequestOptions,
  ): ApiPromise<
    RemoveAttachmentRoutingPolicyLabelResponse,
    Operations.RemoveAttachmentRoutingPolicyLabelError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/routing-policy-label/core-network/{CoreNetworkId}/attachment/{AttachmentId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() },
          { name: "AttachmentId", value: request.attachmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeAttachmentRoutingPolicyLabelResponseSchema },
        errorFactory: Operations.RemoveAttachmentRoutingPolicyLabelError,
      },
      options,
    );
  }

  /**
   * Restore Core Network Policy Version
   *
   * @remarks
   * Restores a previous policy version as a new, immutable version of a core network policy. A
   * subsequent change set is created showing the differences between the LIVE policy and restored
   * policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.RestoreCoreNetworkPolicyVersionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreCoreNetworkPolicyVersion(
    request: Operations.RestoreCoreNetworkPolicyVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<RestoreCoreNetworkPolicyVersionResponse, Operations.RestoreCoreNetworkPolicyVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/core-networks/{CoreNetworkId}/core-network-policy-versions/{PolicyVersionId}/restore",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CoreNetworkId", value: request.coreNetworkId, schema: s.string() },
          { name: "PolicyVersionId", value: request.policyVersionId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: restoreCoreNetworkPolicyVersionResponseSchema },
        errorFactory: Operations.RestoreCoreNetworkPolicyVersionError,
      },
      options,
    );
  }

  /**
   * Start Organization Service Access Update
   *
   * @remarks
   * Enables the Network Manager service for an Amazon Web Services Organization. This can only be
   * called by a management account within the organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartOrganizationServiceAccessUpdateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startOrganizationServiceAccessUpdate(
    request: Operations.StartOrganizationServiceAccessUpdateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    StartOrganizationServiceAccessUpdateResponse,
    Operations.StartOrganizationServiceAccessUpdateError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/organizations/service-access"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => organizationsServiceAccessRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startOrganizationServiceAccessUpdateResponseSchema },
        errorFactory: Operations.StartOrganizationServiceAccessUpdateError,
      },
      options,
    );
  }

  /**
   * Start Route Analysis
   *
   * @remarks
   * Starts analyzing the routing path between the specified source and destination. For more
   * information, see Route Analyzer.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartRouteAnalysisError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startRouteAnalysis(
    request: Operations.StartRouteAnalysisRequest,
    options?: RequestOptions,
  ): ApiPromise<StartRouteAnalysisResponse, Operations.StartRouteAnalysisError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/global-networks/{GlobalNetworkId}/route-analyses"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksRouteAnalysesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startRouteAnalysisResponseSchema },
        errorFactory: Operations.StartRouteAnalysisError,
      },
      options,
    );
  }

  /**
   * Update Attachment Nat Configuration
   *
   * @remarks
   * Updates the NAT configuration of a core network attachment. You can enable or disable NAT
   * gateway support, specify whether the core network installs system routes for the NAT CIDR
   * blocks, and replace the NAT rules of the attachment. Specify at least one of NatGatewaySupport,
   * NatSystemRouteSupport, or NatGatewayRules. Only the core network owner can update the NAT
   * configuration of an attachment. The attachment must be in the AVAILABLE,
   * PENDING_ATTACHMENT_ACCEPTANCE, or PENDING_TAG_ACCEPTANCE state. Changes are applied
   * asynchronously, and the attachment is in the UPDATING state while they are applied. If the
   * attachment is pending acceptance, the NAT configuration is stored and is applied after the
   * attachment is accepted.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAttachmentNatConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAttachmentNatConfiguration(
    request: Operations.UpdateAttachmentNatConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAttachmentNatConfigurationResponse, Operations.UpdateAttachmentNatConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/attachments/{AttachmentId}/nat-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AttachmentId", value: request.attachmentId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => attachmentsNatConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAttachmentNatConfigurationResponseSchema },
        errorFactory: Operations.UpdateAttachmentNatConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Network Resource Metadata
   *
   * @remarks
   * Updates the resource metadata for the specified global network.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateNetworkResourceMetadataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudWanError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateNetworkResourceMetadata(
    request: Operations.UpdateNetworkResourceMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateNetworkResourceMetadataResponse, Operations.UpdateNetworkResourceMetadataError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/global-networks/{GlobalNetworkId}/network-resources/{ResourceArn}/metadata",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "GlobalNetworkId", value: request.globalNetworkId, schema: s.string() },
          { name: "ResourceArn", value: request.resourceArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => globalNetworksNetworkResourcesMetadataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateNetworkResourceMetadataResponseSchema },
        errorFactory: Operations.UpdateNetworkResourceMetadataError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AcceptAttachmentRequest = {
    /** The ID of the attachment. */
    attachmentId: string;
  };

  export class AcceptAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateConnectAttachmentRequest = {
    body?: ConnectAttachmentsRequest;
  };

  export class CreateConnectAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConnectAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateCoreNetworkPrefixListAssociationRequest = {
    body?: PrefixListRequest;
  };

  export class CreateCoreNetworkPrefixListAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCoreNetworkPrefixListAssociationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateSiteToSiteVpnAttachmentRequest = {
    body?: SiteToSiteVpnAttachmentsRequest;
  };

  export class CreateSiteToSiteVpnAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSiteToSiteVpnAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateTransitGatewayPeeringRequest = {
    body?: TransitGatewayPeeringsRequest;
  };

  export class CreateTransitGatewayPeeringError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTransitGatewayPeeringError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateTransitGatewayRouteTableAttachmentRequest = {
    body?: TransitGatewayRouteTableAttachmentsRequest;
  };

  export class CreateTransitGatewayRouteTableAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTransitGatewayRouteTableAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteAttachmentRequest = {
    /** The ID of the attachment to delete. */
    attachmentId: string;
  };

  export class DeleteAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteCoreNetworkPolicyVersionRequest = {
    /** The ID of a core network for the deleted policy. */
    coreNetworkId: string;
    /** The version ID of the deleted policy. */
    policyVersionId: number;
  };

  export class DeleteCoreNetworkPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCoreNetworkPolicyVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeletePeeringRequest = {
    /** The ID of the peering connection to delete. */
    peeringId: string;
  };

  export class DeletePeeringError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePeeringError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ExecuteCoreNetworkChangeSetRequest = {
    /** The ID of a core network. */
    coreNetworkId: string;
    /** The ID of the policy version. */
    policyVersionId: number;
  };

  export class ExecuteCoreNetworkChangeSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteCoreNetworkChangeSetError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetConnectAttachmentRequest = {
    /** The ID of the attachment. */
    attachmentId: string;
  };

  export class GetConnectAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetCoreNetworkChangeEventsRequest = {
    /** The ID of a core network. */
    coreNetworkId: string;
    /** The ID of the policy version. */
    policyVersionId: number;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetCoreNetworkChangeEventsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCoreNetworkChangeEventsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetCoreNetworkChangeSetRequest = {
    /** The ID of a core network. */
    coreNetworkId: string;
    /** The ID of the policy version. */
    policyVersionId: number;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetCoreNetworkChangeSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCoreNetworkChangeSetError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetCoreNetworkPolicyRequest = {
    /** The ID of a core network. */
    coreNetworkId: string;
    /** The ID of a core network policy version. */
    policyVersionId?: number;
    /** The alias of a core network policy */
    alias?: AliasGetCoreNetworkPolicy;
  };

  export class GetCoreNetworkPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCoreNetworkPolicyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetNetworkResourceCountsRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /**
     * The resource type. The following are the supported resource types for Direct Connect: dxcon
     * dx-gateway dx-vif The following are the supported resource types for Network Manager:
     * attachment connect-peer connection core-network device link peering site The following are
     * the supported resource types for Amazon VPC: customer-gateway transit-gateway
     * transit-gateway-attachment transit-gateway-connect-peer transit-gateway-route-table
     * vpn-connection
     */
    resourceType?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetNetworkResourceCountsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNetworkResourceCountsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetNetworkResourceRelationshipsRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of a core network. */
    coreNetworkId?: string;
    /** The ARN of the registered gateway. */
    registeredGatewayArn?: string;
    /** The Amazon Web Services Region. */
    awsRegion?: string;
    /** The Amazon Web Services account ID. */
    accountId?: string;
    /**
     * The resource type. The following are the supported resource types for Direct Connect: dxcon
     * dx-gateway dx-vif The following are the supported resource types for Network Manager:
     * attachment connect-peer connection core-network device link peering site The following are
     * the supported resource types for Amazon VPC: customer-gateway transit-gateway
     * transit-gateway-attachment transit-gateway-connect-peer transit-gateway-route-table
     * vpn-connection
     */
    resourceType?: string;
    /** The ARN of the gateway. */
    resourceArn?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetNetworkResourceRelationshipsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNetworkResourceRelationshipsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetNetworkResourcesRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of a core network. */
    coreNetworkId?: string;
    /** The ARN of the gateway. */
    registeredGatewayArn?: string;
    /** The Amazon Web Services Region. */
    awsRegion?: string;
    /** The Amazon Web Services account ID. */
    accountId?: string;
    /**
     * The resource type. The following are the supported resource types for Direct Connect: dxcon
     * dx-gateway dx-vif The following are the supported resource types for Network Manager:
     * attachment connect-peer connection core-network device link peering site The following are
     * the supported resource types for Amazon VPC: customer-gateway transit-gateway
     * transit-gateway-attachment transit-gateway-connect-peer transit-gateway-route-table
     * vpn-connection
     */
    resourceType?: string;
    /** The ARN of the resource. */
    resourceArn?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetNetworkResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNetworkResourcesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetNetworkRoutesRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    body?: GlobalNetworksNetworkRoutesRequest;
  };

  export class GetNetworkRoutesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNetworkRoutesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetNetworkTelemetryRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of a core network. */
    coreNetworkId?: string;
    /** The ARN of the gateway. */
    registeredGatewayArn?: string;
    /** The Amazon Web Services Region. */
    awsRegion?: string;
    /** The Amazon Web Services account ID. */
    accountId?: string;
    /**
     * The resource type. The following are the supported resource types: connect-peer
     * transit-gateway-connect-peer vpn-connection
     */
    resourceType?: string;
    /** The ARN of the resource. */
    resourceArn?: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class GetNetworkTelemetryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetNetworkTelemetryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetRouteAnalysisRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ID of the route analysis. */
    routeAnalysisId: string;
  };

  export class GetRouteAnalysisError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRouteAnalysisError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetSiteToSiteVpnAttachmentRequest = {
    /** The ID of the attachment. */
    attachmentId: string;
  };

  export class GetSiteToSiteVpnAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSiteToSiteVpnAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetTransitGatewayPeeringRequest = {
    /** The ID of the peering request. */
    peeringId: string;
  };

  export class GetTransitGatewayPeeringError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTransitGatewayPeeringError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetTransitGatewayRouteTableAttachmentRequest = {
    /** The ID of the transit gateway route table attachment. */
    attachmentId: string;
  };

  export class GetTransitGatewayRouteTableAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTransitGatewayRouteTableAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListAttachmentNatConfigurationsRequest = {
    body?: NatConfigurationsRequest;
  };

  export class ListAttachmentNatConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttachmentNatConfigurationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListAttachmentRoutingPolicyAssociationsRequest = {
    /** The ID of the core network to list attachment routing policy associations for. */
    coreNetworkId: string;
    /** The ID of a specific attachment to filter the routing policy associations. */
    attachmentId?: string;
    /** The maximum number of results to return in a single page. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListAttachmentRoutingPolicyAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttachmentRoutingPolicyAssociationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListAttachmentsRequest = {
    /** The ID of a core network. */
    coreNetworkId?: string;
    /** The type of attachment. */
    attachmentType?: AttachmentTypeListAttachments;
    /** The Region where the edge is located. */
    edgeLocation?: string;
    /** The state of the attachment. */
    state?: StateListAttachments;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListAttachmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttachmentsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListCoreNetworkPolicyVersionsRequest = {
    /** The ID of a core network. */
    coreNetworkId: string;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListCoreNetworkPolicyVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCoreNetworkPolicyVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListCoreNetworkPrefixListAssociationsRequest = {
    /** The ID of the core network to list prefix list associations for. */
    coreNetworkId: string;
    /** The ARN of a specific prefix list to filter the associations. */
    prefixListArn?: string;
    /** The maximum number of results to return in a single page. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListCoreNetworkPrefixListAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCoreNetworkPrefixListAssociationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListCoreNetworkRoutingInformationRequest = {
    /** The ID of the core network to retrieve routing information for. */
    coreNetworkId: string;
    /** The maximum number of routing information entries to return in a single page. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
    body?: CoreNetworksCoreNetworkRoutingInformationRequest;
  };

  export class ListCoreNetworkRoutingInformationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCoreNetworkRoutingInformationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListOrganizationServiceAccessStatusRequest = {
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export type ListPeeringsRequest = {
    /** The ID of a core network. */
    coreNetworkId?: string;
    /** Returns a list of a peering requests. */
    peeringType?: PeeringTypeListPeerings;
    /** Returns a list edge locations for the */
    edgeLocation?: string;
    /** Returns a list of the peering request states. */
    state?: StateListPeerings;
    /** The maximum number of results to return. */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListPeeringsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPeeringsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutAttachmentRoutingPolicyLabelRequest = {
    body?: RoutingPolicyLabelRequest;
  };

  export class PutAttachmentRoutingPolicyLabelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAttachmentRoutingPolicyLabelError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type PutCoreNetworkPolicyRequest = {
    /** The ID of a core network. */
    coreNetworkId: string;
    body?: CoreNetworksCoreNetworkPolicyRequest;
  };

  export class PutCoreNetworkPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"coreNetworkPolicyException", CoreNetworkPolicyException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutCoreNetworkPolicyError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 400,
        kind: "coreNetworkPolicyException",
        decode: { kind: "json", schema: coreNetworkPolicyExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type RejectAttachmentRequest = {
    /** The ID of the attachment. */
    attachmentId: string;
  };

  export class RejectAttachmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RejectAttachmentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RemoveAttachmentRoutingPolicyLabelRequest = {
    /** The ID of the core network containing the attachment. */
    coreNetworkId: string;
    /** The ID of the attachment to remove the routing policy label from. */
    attachmentId: string;
  };

  export class RemoveAttachmentRoutingPolicyLabelError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveAttachmentRoutingPolicyLabelError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type RestoreCoreNetworkPolicyVersionRequest = {
    /** The ID of a core network. */
    coreNetworkId: string;
    /** The ID of the policy version to restore. */
    policyVersionId: number;
  };

  export class RestoreCoreNetworkPolicyVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreCoreNetworkPolicyVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartOrganizationServiceAccessUpdateRequest = {
    body?: OrganizationsServiceAccessRequest;
  };

  export class StartOrganizationServiceAccessUpdateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartOrganizationServiceAccessUpdateError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartRouteAnalysisRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    body?: GlobalNetworksRouteAnalysesRequest;
  };

  export class StartRouteAnalysisError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartRouteAnalysisError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateAttachmentNatConfigurationRequest = {
    /** The ID of the attachment to update the NAT configuration for. */
    attachmentId: string;
    body?: AttachmentsNatConfigurationRequest;
  };

  export class UpdateAttachmentNatConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAttachmentNatConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateNetworkResourceMetadataRequest = {
    /** The ID of the global network. */
    globalNetworkId: string;
    /** The ARN of the resource. */
    resourceArn: string;
    body?: GlobalNetworksNetworkResourcesMetadataRequest;
  };

  export class UpdateNetworkResourceMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNetworkResourceMetadataError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
