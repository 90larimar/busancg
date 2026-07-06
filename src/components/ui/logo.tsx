import Image from "next/image";
import { cn } from "@/lib/utils";
import { LOGOS } from "@/lib/images";

interface LogoProps {
  variant?: "main" | "symbol" | "vertical" | "badge";
  className?: string;
  priority?: boolean;
}

const sources = {
  main: { src: LOGOS.main, w: 180, h: 48 },
  symbol: { src: LOGOS.symbol, w: 56, h: 56 },
  vertical: { src: LOGOS.vertical, w: 120, h: 140 },
  badge: { src: LOGOS.badge, w: 100, h: 32 },
};

export function Logo({ variant = "main", className, priority }: LogoProps) {
  const { src, w, h } = sources[variant];
  return (
    <Image
      src={src}
      alt="철거의 모든것"
      width={w}
      height={h}
      priority={priority}
      className={cn("h-auto w-auto object-contain", className)}
    />
  );
}
