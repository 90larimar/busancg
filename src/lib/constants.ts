export const SITE = {
  name: "철거의 모든것",
  title: "철거의 모든것 | 부산·경남 철거 전문",
  domain: "busancg.com",
  url: "https://busancg.com",
  phone: "010-2968-2914",
  phoneTel: "01029682914",
  email: "contact@busancg.com",
  adminEmail: "contact@busancg.com",
  address: "부산광역시 연제구 과정로283번나길 31, 1층",
  maps: {
    googleEmbed:
      "https://maps.google.com/maps?q=부산광역시+연제구+과정로283번나길+31&output=embed",
    googleUrl: "https://maps.google.com/maps?q=부산광역시+연제구+과정로283번나길+31",
    naverEmbed:
      "https://map.naver.com/v5/embed/search/부산광역시%20연제구%20과정로283번나길%2031",
  },
  businessNumber: "609-32-93044",
  bank: "BNK 부산은행",
  bankAccount: "101-2091-0157-00",
  bankHolder: "철거의모든것(철모) 심기헌",
  description: "부산·경남 철거, 원상복구, 상가철거, 폐기물처리 전문.",
  keywords: [
    "부산철거",
    "부산상가철거",
    "부산원상복구",
    "부산폐기물",
    "철거지원금",
    "부산철거업체",
    "김해철거",
    "양산철거",
    "창원철거",
    "울산철거",
    "경남철거",
    "사무실철거",
    "병원철거",
    "공장철거",
    "철거의모든것",
  ],
} as const;

export const socialLinks = {
  naverBlogPrimary: "https://blog.naver.com/wildcompany2914",
  naverBlogSecondary: "https://blog.naver.com/bbuming",
  youtube:
    "https://youtube.com/channel/UCEvxAsbYXREQfYb3G9UCT6w?si=xTDtl_5Lo7nDf1gX",
  kakaoChannel: "https://pf.kakao.com/_JEsxmn",
} as const;

export const CHANNEL_LABELS = {
  kakao: "카카오톡 상담",
  phone: "010-2968-2914",
  blogPrimary: "시공사례 보기",
  blogSecondary: "시공사례 블로그",
  youtube: "현장 영상 보기",
  naverBlog: "네이버 블로그",
} as const;

export const NAV_LINKS = [
  { href: "#why", label: "강점" },
  { href: "#portfolio", label: "시공사례" },
  { href: "#services", label: "철거종류" },
  { href: "#subsidy", label: "지원금" },
  { href: "#process", label: "과정" },
  { href: "#reviews", label: "후기" },
  { href: "#gallery", label: "갤러리" },
  { href: "#contact", label: "견적" },
] as const;

export const WHY_US = [
  {
    id: "experience",
    title: "부산·경남 250건 이상",
    desc: "검증된 현장 실적과 지역 전문성",
    icon: "map",
  },
  {
    id: "quote",
    title: "무료 현장견적",
    desc: "방문 후 투명하고 정확한 견적 제공",
    icon: "clipboard",
  },
  {
    id: "waste",
    title: "합법 폐기물 처리",
    desc: "신고·반출·처리까지 완벽 대응",
    icon: "recycle",
  },
  {
    id: "restoration",
    title: "원상복구 가능",
    desc: "임대차 계약 기준 맞춤 복구",
    icon: "paintbrush",
  },
  {
    id: "subsidy",
    title: "최대 600만원 지원금",
    desc: "자격 확인부터 신청 대행",
    icon: "banknote",
  },
  {
    id: "night",
    title: "야간 철거 가능",
    desc: "영업 방해 최소화 야간 시공",
    icon: "moon",
  },
] as const;

export const STATS = [
  { value: 250, suffix: "+", label: "현장", sub: "Completed" },
  { value: 98, suffix: "%", label: "만족", sub: "Customer" },
  { value: 24, suffix: "H", label: "상담", sub: "Consulting" },
  { value: 100, suffix: "%", label: "부산경남", sub: "전지역" },
] as const;

export const SERVICE_CARDS = [
  { id: "commercial", title: "상가", icon: "store" },
  { id: "office", title: "사무실", icon: "building" },
  { id: "factory", title: "공장", icon: "factory" },
  { id: "hospital", title: "병원", icon: "heart" },
  { id: "academy", title: "학원", icon: "graduation" },
  { id: "cafe", title: "카페", icon: "coffee" },
  { id: "restaurant", title: "식당", icon: "utensils" },
  { id: "house", title: "주택", icon: "home" },
  { id: "restoration", title: "원상복구", icon: "paintbrush" },
  { id: "waste", title: "폐기물", icon: "trash" },
] as const;

export const PROCESS_STEPS = [
  { step: "01", title: "문의", description: "전화·카카오·온라인 무료 상담" },
  { step: "02", title: "현장방문", description: "전문가 직접 방문·현장 파악" },
  { step: "03", title: "견적", description: "투명하고 정확한 견적서 제공" },
  { step: "04", title: "철거", description: "안전 관리 하에 신속 시공" },
  { step: "05", title: "폐기물", description: "분리수거·반출·합법 처리" },
  { step: "06", title: "완료", description: "최종 점검 및 완료 보고" },
] as const;

export const SUBSIDY_INFO = {
  maxAmount: "600만원",
  targets: [
    "소상공인 폐업·이전 사업자",
    "상가·사무실 임차인",
    "건축물 해체·철거 예정자",
    "지자체 지원 대상 업종",
  ],
  steps: [
    "무료 상담 및 자격 확인",
    "필요 서류 안내 및 준비",
    "지원금 신청 대행",
    "승인 후 철거 작업 진행",
  ],
} as const;

export const ABOUT = {
  name: "심기헌",
  title: "대표",
  message:
    "철거는 단순히 부수는 작업이 아닙니다. 고객의 시간과 자산을 지키는 일입니다. 10년 이상 부산·경남 현장을 직접 책임져 온 경험으로, 투명한 견적과 안전한 시공을 약속드립니다.",
  philosophy:
    "정직한 견적, 안전한 시공, 깔끔한 마무리 — 이 세 가지를 절대 타협하지 않습니다.",
  experience: "10년+",
  certifications: ["건설폐기물 처리 신고", "산업안전보건 관리", "소방안전 관리"],
} as const;

export const GALLERY_CATEGORIES = [
  "전체",
  "작업현장",
  "철거완료",
  "장비작업",
  "원상복구",
  "폐기물처리",
] as const;

export const REVIEW_SOURCES = [
  { id: "google", label: "Google", color: "#4285F4" },
  { id: "naver", label: "네이버", color: "#03C75A" },
  { id: "blog", label: "블로그", color: "#FDBA2D" },
] as const;

export const FOOTER_CHANNELS = [
  { href: socialLinks.naverBlogPrimary, label: CHANNEL_LABELS.naverBlog },
  { href: socialLinks.naverBlogSecondary, label: CHANNEL_LABELS.blogSecondary },
  { href: socialLinks.youtube, label: "유튜브" },
  { href: socialLinks.kakaoChannel, label: CHANNEL_LABELS.kakao },
] as const;
