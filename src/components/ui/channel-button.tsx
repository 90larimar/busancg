import { cn } from "@/lib/utils";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

type ChannelVariant = "kakao" | "phone" | "outline";

interface ChannelButtonProps {
  href: string;
  variant: ChannelVariant;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  icon?: React.ReactNode;
}

const styles: Record<ChannelVariant, string> = {
  kakao:
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-secondary transition-all hover:bg-[#f5b01a] hover:shadow-lg hover:shadow-primary/25 active:scale-[0.98]",
  phone:
    "inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-secondary/90 active:scale-[0.98]",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-full border border-secondary/15 bg-white px-6 py-3 text-sm font-semibold text-secondary transition-all hover:border-primary hover:text-primary active:scale-[0.98]",
};

export function ChannelButton({
  href,
  variant,
  children,
  className,
  external = true,
  icon,
}: ChannelButtonProps) {
  const isTel = href.startsWith("tel:");
  return (
    <Link
      href={href}
      className={cn(styles[variant], className)}
      target={!isTel && external ? "_blank" : undefined}
      rel={!isTel && external ? "noopener noreferrer" : undefined}
    >
      {icon}
      {children}
      {!isTel && external && <ExternalLink className="hidden h-3.5 w-3.5 opacity-40 sm:inline" />}
    </Link>
  );
}
