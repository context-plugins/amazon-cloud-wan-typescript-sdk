import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAwsNetworkManagerOperationsApiSchema,
  type ProtocolAwsNetworkManagerOperationsApi,
} from "./protocol-aws-network-manager-operations-api.js";

export type ConnectAttachmentOptions = {
  /** The protocol used for the attachment connection. */
  protocol?: ProtocolAwsNetworkManagerOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectAttachmentOptionsSchema: Schema<ConnectAttachmentOptions> =
  s.object<ConnectAttachmentOptions>(
    {
      protocol: s.optional(s.lazy(() => protocolAwsNetworkManagerOperationsApiSchema)),
      _keysMap: {
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
