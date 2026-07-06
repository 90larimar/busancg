import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer";
}

export function Container({
  children,
  className,
  as: Tag = "div",
}: ContainerProps) {
  return <Tag className={cn("container-main", className)}>{children}</Tag>;
}

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: "white" | "accent" | "dark";
}

export function Section({
  children,
  id,
  className,
  background = "white",
}: SectionProps) {
  const bg = {
    white: "bg-white",
    accent: "bg-accent",
    dark: "bg-secondary text-white",
  };
  return (
    <section id={id} className={cn("section-y", bg[background], className)}>
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-16 md:mb-24",
        align === "center" && "text-center",
        className
      )}
    >
      {label && <p className="text-label mb-4">{label}</p>}
      <h2
        className={cn(
          "heading-section text-balance",
          dark ? "text-white" : "text-secondary"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-body mt-5 max-w-2xl",
            align === "center" && "mx-auto",
            dark ? "text-white/60" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
