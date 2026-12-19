const RE_WEAK_PREFIX = /^W\//;

/** Whether an entity tag is weak (`W/"..."`). */
export function isWeakETag(etag: string): boolean {
  return RE_WEAK_PREFIX.test(etag);
}

/** The opaque part of an entity tag, without its weak prefix. */
export function opaqueETag(etag: string): string {
  return etag.replace(RE_WEAK_PREFIX, "");
}

/** Weak comparison (RFC 9110 §8.8.3.2): equal opaque tags, either may be weak. */
export function weakETagMatch(a: string, b: string): boolean {
  return opaqueETag(a) === opaqueETag(b);
}
