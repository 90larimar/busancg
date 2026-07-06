/**
 * public/assets/images 실제 파일 경로
 * 각 이미지는 사이트 전체에서 최대 1회만 사용
 * 노출 금지: 명함, 명함앞, 통장, 사업자등록증, placeholder
 * 갤러리 제외: Before/After 카드형(3,4,6,8,11 및 1,2 png), 홍보·지원금·폐기물 안내
 */

const FORBIDDEN = new Set([
  "명함.png",
  "명함앞.png",
  "통장.png",
  "사업자등록증.PNG",
  "placeholder.svg",
]);

export function assetPath(filename: string): string {
  if (FORBIDDEN.has(filename)) {
    throw new Error(`Forbidden image: ${filename}`);
  }
  return `/assets/images/${encodeURIComponent(filename)}`;
}

export const CARD_ASPECT = "4/5" as const;

export const LOGOS = {
  main: assetPath("철모로고 (2).png"),
  symbol: assetPath("철모로고 (3).png"),
  vertical: assetPath("철모로고 (1).png"),
  badge: assetPath("철모로고 (4).png"),
} as const;

/** 섹션별 단일 사용 이미지 */
export const SITE_IMAGES = {
  /** Hero 메인 — 작업자 벽면 절단 */
  heroMain: assetPath("현장사진 (7).png"),
  aboutPortrait: assetPath("프로필.png"),
  subsidyBanner: assetPath("현장사진 (5).png"),
  processBg: assetPath("12.png"),
} as const;

/** Before/After 시공사례 — Portfolio 전용 카드 이미지 */
export const CASE_STUDIES = [
  {
    id: "case-1",
    title: "원상복구 시공",
    location: "부산",
    category: "원상복구",
    image: assetPath("현장사진 (3).png"),
  },
  {
    id: "case-2",
    title: "상가 인테리어 철거",
    location: "부산",
    category: "상가철거",
    image: assetPath("현장사진 (4).png"),
  },
  {
    id: "case-3",
    title: "사무실 철거",
    location: "부산",
    category: "사무실철거",
    image: assetPath("현장사진 (6).png"),
  },
  {
    id: "case-4",
    title: "주방·식당 철거",
    location: "부산",
    category: "상가철거",
    image: assetPath("현장사진 (8).png"),
  },
  {
    id: "case-5",
    title: "매장 철거 완료",
    location: "부산",
    category: "상가철거",
    image: assetPath("현장사진 (11).png"),
  },
] as const;

/** Before/After 카드 이미지 경로 */
export const CASE_STUDY_IMAGE_SET = new Set([
  ...CASE_STUDIES.map((c) => c.image),
  assetPath("현장사진 (1).png"),
  assetPath("현장사진 (2).png"),
]);

/** 사이트 다른 섹션에서 사용 중 — 갤러리 노출 금지 */
export const GALLERY_EXCLUDED_IMAGES = new Set([
  ...CASE_STUDY_IMAGE_SET,
  SITE_IMAGES.heroMain,
  SITE_IMAGES.subsidyBanner,
  SITE_IMAGES.aboutPortrait,
  SITE_IMAGES.processBg,
  assetPath("현장사진 (9).png"),
]);

/** 현장 갤러리 — 일반 현장사진만 (B&A·홍보 이미지 제외) */
export const GALLERY_PHOTOS = [
  {
    id: "g1",
    title: "그라인더 바닥 작업",
    location: "부산",
    category: "작업현장",
    image: assetPath("현장사진 (1).jpg"),
  },
  {
    id: "g2",
    title: "천장 절단 작업",
    location: "부산",
    category: "장비작업",
    image: assetPath("현장사진 (2).jpg"),
  },
  {
    id: "g3",
    title: "망치 철거 작업",
    location: "부산",
    category: "장비작업",
    image: assetPath("현장사진 (10).png"),
  },
] as const;

export const SUBSIDY_BANNER = SITE_IMAGES.subsidyBanner;
export const PROCESS_BG = SITE_IMAGES.processBg;
