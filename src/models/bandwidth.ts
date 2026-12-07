import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Bandwidth = {
  /** Upload speed in Mbps. */
  uploadSpeed?: number;
  /** Download speed in Mbps. */
  downloadSpeed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bandwidthSchema: Schema<Bandwidth> = s.object<Bandwidth>(
  {
    uploadSpeed: s.optional(s.int()),
    downloadSpeed: s.optional(s.int()),
    _keysMap: {
      uploadSpeed: "UploadSpeed",
      downloadSpeed: "DownloadSpeed",
    },
  },
  { additionalProperties: s.json() },
);
