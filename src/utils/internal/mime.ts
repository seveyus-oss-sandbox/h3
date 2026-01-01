// https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types/Common_types
const COMMON_MIME_TYPES: Record<string, string> = {
  ".html": "text/html",
  ".htm": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".cjs": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain",
  ".xml": "application/xml",

  ".gif": "image/gif",
  ".ico": "image/vnd.microsoft.icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",

  ".woff": "font/woff",
  ".woff2": "font/woff2",

  ".mp4": "video/mp4",
  ".webm": "video/webm",

  ".zip": "application/zip",

  ".pdf": "application/pdf",

  ".wasm": "application/wasm",
};

export function getExtension(path: string): string | undefined {
  const filename = path.split("/").pop();
  if (!filename) {
    return;
  }
  const separatorIndex = filename.lastIndexOf(".");
  if (separatorIndex !== -1) {
    return filename.slice(separatorIndex);
  }
}

const _STRIP_EXTENSION_DOT = false;

export function getType(ext: string | undefined): string | undefined {
  if (_STRIP_EXTENSION_DOT && ext) {
    // Accept extensions given without their leading dot.
    ext = ext.startsWith(".") ? ext : `.${ext}`;
  }
  return ext ? COMMON_MIME_TYPES[ext.toLowerCase()] : undefined;
}

export class MimeTable {
  private readonly types: Record<string, string>;

  constructor(extra: Record<string, string> = {}) {
    this.types = { ...COMMON_MIME_TYPES, ...extra };
  }

  lookup(path: string): string | undefined {
    const ext = getExtension(path);
    return ext ? this.types[ext.toLowerCase()] : undefined;
  }

  has(ext: string): boolean {
    return ext.toLowerCase() in this.types;
  }
}
