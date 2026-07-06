export interface PortfolioItem {
  id: string;
  title: string;
  location: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  content: string;
  service: string;
  source?: "google" | "naver" | "blog";
  createdAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  order: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  aspectRatio?: string;
  createdAt: string;
}

export const defaultPortfolio: PortfolioItem[] = [
  {
    id: "1",
    title: "해운대 상가 철거",
    location: "부산 해운대구",
    category: "상가철거",
    beforeImage:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    createdAt: "2025-12-01",
  },
  {
    id: "2",
    title: "수영동 사무실 원상복구",
    location: "부산 수영구",
    category: "원상복구",
    beforeImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    createdAt: "2025-11-15",
  },
  {
    id: "3",
    title: "김해 공장 철거",
    location: "경남 김해시",
    category: "폐기물처리",
    beforeImage:
      "https://images.unsplash.com/photo-1581094794329-cd9f75d5c2f2?w=800&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    createdAt: "2025-10-20",
  },
  {
    id: "4",
    title: "서면 카페 인테리어 철거",
    location: "부산 부산진구",
    category: "상가철거",
    beforeImage:
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    createdAt: "2025-09-08",
  },
];

export const defaultReviews: ReviewItem[] = [
  {
    id: "1",
    name: "박**",
    location: "부산 해운대구",
    rating: 5,
    content:
      "상가 철거 견적이 다른 업체보다 훨씬 합리적이었고, 작업도 하루 만에 깔끔하게 끝났습니다. 야간 작업도 소음 걱정 없이 잘 해주셨어요.",
    service: "상가철거",
    source: "google",
    createdAt: "2025-12-10",
  },
  {
    id: "2",
    name: "이**",
    location: "경남 창원시",
    rating: 5,
    content:
      "사무실 이전하면서 원상복구까지 맡겼는데 임대인 검수도 한 번에 통과했습니다. 꼼꼼하고 전문적입니다.",
    service: "원상복구",
    source: "naver",
    createdAt: "2025-11-22",
  },
  {
    id: "3",
    name: "최**",
    location: "부산 수영구",
    rating: 5,
    content:
      "철거지원금 신청부터 철거까지 원스톱으로 해결해 주셔서 정말 편했습니다. 서류 준비도 다 도와주셨어요.",
    service: "철거지원금",
    source: "blog",
    createdAt: "2025-10-05",
  },
  {
    id: "4",
    name: "정**",
    location: "부산 사하구",
    rating: 5,
    content:
      "폐기물 처리가 깔끔하게 되었고, 작업 후 현장도 정리가 완벽했습니다. 다음에도 꼭 이용하겠습니다.",
    service: "폐기물처리",
    source: "google",
    createdAt: "2025-09-18",
  },
];

export const defaultFAQ: FAQItem[] = [
  {
    id: "1",
    question: "철거 견적은 어떻게 받을 수 있나요?",
    answer:
      "전화, 카카오톡, 또는 홈페이지 AI 견적 신청을 통해 무료 견적을 받으실 수 있습니다. 현장 방문 후 정확한 견적을 제공해 드립니다.",
    order: 1,
  },
  {
    id: "2",
    question: "철거 작업 기간은 얼마나 걸리나요?",
    answer:
      "현장 규모와 철거 범위에 따라 다르지만, 일반 상가·사무실은 1~3일, 대형 현장은 1주일 내외로 완료됩니다.",
    order: 2,
  },
  {
    id: "3",
    question: "철거지원금은 누가 받을 수 있나요?",
    answer:
      "소상공인 폐업·이전 사업자, 상가·사무실 임차인 등 지자체 지원 대상에 해당하는 경우 최대 600만원까지 지원받을 수 있습니다. 자격 확인은 무료 상담을 통해 가능합니다.",
    order: 3,
  },
  {
    id: "4",
    question: "야간 작업이 가능한가요?",
    answer:
      "네, 가능합니다. 소음 민원이 우려되는 현장은 야간·심야 작업을 진행하여 주변 민원을 최소화합니다.",
    order: 4,
  },
  {
    id: "5",
    question: "서비스 지역은 어디인가요?",
    answer:
      "부산광역시 전 지역과 경상남도 전 지역을 서비스하고 있습니다. 거리에 관계없이 동일한 품질의 서비스를 제공합니다.",
    order: 5,
  },
  {
    id: "6",
    question: "폐기물 처리도 함께 해주시나요?",
    answer:
      "네, 철거와 함께 건설폐기물·일반폐기물 분리수거, 반출, 합법적 처리까지 원스톱으로 진행합니다.",
    order: 6,
  },
];

export const defaultGallery: GalleryItem[] = [];

export interface SiteSettings {
  bannerImage: string;
  representativeImage: string;
  heroVideoUrl?: string;
}

export const defaultSettings: SiteSettings = {
  bannerImage: "/assets/images/%ED%98%84%EC%9E%A5%EC%82%AC%EC%A7%84%20(1).jpg",
  representativeImage: "/assets/images/%ED%94%84%EB%A1%9C%ED%95%84.png",
};
