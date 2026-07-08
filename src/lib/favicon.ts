import faviconConfig from "../../favicon.config.json";

export const FAVICON_VERSION = faviconConfig.version;

/** 파비콘·manifest URL에 캐시 버스팅 쿼리를 붙입니다. */
export function faviconUrl(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${normalized}?v=${FAVICON_VERSION}`;
}
