"use client";

import { CHANNEL_LABELS, NAV_LINKS, SITE, socialLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ChannelButton } from "@/components/ui/channel-button";
import { Logo } from "@/components/ui/logo";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, MapPin, Phone, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/layout";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 20));

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border/60 bg-white/95 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <Container className="flex h-[72px] items-center justify-between lg:h-20">
        <Link href="/" className="flex items-center">
          <Logo variant="main" className="h-9 md:h-10" priority />
        </Link>

        <nav className="hidden items-center gap-7 xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-secondary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ChannelButton
            href={`tel:${SITE.phoneTel}`}
            variant="phone"
            external={false}
            icon={<Phone className="h-4 w-4" />}
            className="!px-5 !py-2.5 !text-xs"
          >
            {CHANNEL_LABELS.phone}
          </ChannelButton>
          <ChannelButton
            href={socialLinks.kakaoChannel}
            variant="kakao"
            className="!px-5 !py-2.5 !text-xs"
          >
            {CHANNEL_LABELS.kakao}
          </ChannelButton>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="메뉴"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <motion.div
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="overflow-hidden border-t border-border bg-white lg:hidden"
      >
        <nav className="container-main flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-muted hover:bg-accent hover:text-secondary"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 flex flex-col gap-2">
            <ChannelButton
              href={socialLinks.kakaoChannel}
              variant="kakao"
              className="w-full"
            >
              {CHANNEL_LABELS.kakao}
            </ChannelButton>
            <ChannelButton
              href={`tel:${SITE.phoneTel}`}
              variant="phone"
              external={false}
              icon={<Phone className="h-4 w-4" />}
              className="w-full"
            >
              {CHANNEL_LABELS.phone}
            </ChannelButton>
            <ChannelButton
              href={socialLinks.naverBlogPrimary}
              variant="outline"
              className="w-full"
            >
              {CHANNEL_LABELS.blogPrimary}
            </ChannelButton>
            <p className="flex items-start gap-2 px-4 pt-2 text-xs text-muted">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <a
                href={SITE.maps.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary"
              >
                {SITE.address}
              </a>
            </p>
          </div>
        </nav>
      </motion.div>
    </header>
  );
}
