export const tokens = {
  colors: {
    primary: "#FDBA2D",
    secondary: "#111111",
    background: "#FFFFFF",
    accent: "#F7F7F7",
    muted: "#6B7280",
    border: "#E5E7EB",
    borderLight: "#F3F4F6",
  },
  font: {
    family: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    weight: {
      bold: 700,
      semibold: 600,
      medium: 500,
    },
    tracking: {
      tight: "-0.02em",
      normal: "-0.01em",
      wide: "0.05em",
      wider: "0.1em",
    },
  },
  layout: {
    container: "1280px",
    grid: "1440px",
    sectionY: {
      mobile: "5rem",
      desktop: "8rem",
    },
  },
  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    full: "9999px",
  },
  shadow: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.04)",
    md: "0 4px 24px -4px rgb(0 0 0 / 0.08)",
    lg: "0 12px 48px -12px rgb(0 0 0 / 0.12)",
    xl: "0 24px 64px -16px rgb(0 0 0 / 0.16)",
  },
  motion: {
    ease: [0.22, 1, 0.36, 1] as const,
    duration: {
      fast: 0.2,
      normal: 0.4,
      slow: 0.7,
    },
  },
} as const;

export const images = {
  hero: "/assets/images/%ED%98%84%EC%9E%A5%EC%82%AC%EC%A7%84%20(1).jpg",
  heroWork: "/assets/images/12.png",
  about: "/assets/images/%ED%94%84%EB%A1%9C%ED%95%84.png",
  cta: "/assets/images/%ED%98%84%EC%9E%A5%EC%82%AC%EC%A7%84%20(2).jpg",
} as const;
