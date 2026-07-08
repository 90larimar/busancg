"use client";

import { CHANNEL_LABELS, FOOTER_CHANNELS, NAV_LINKS, SITE } from "@/lib/constants";
import { Container } from "@/components/ui/layout";
import { ChannelButton } from "@/components/ui/channel-button";
import { Logo } from "@/components/ui/logo";
import { MapPin, Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-white">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/">
              <Logo variant="main" className="h-10" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              부산·경남 철거 전문업체. 상가·사무실·병원·공장 철거부터
              원상복구, 폐기물, 철거지원금까지.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {FOOTER_CHANNELS.map((ch) => (
                <a
                  key={ch.href}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-primary hover:text-primary"
                >
                  {ch.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-wider text-primary uppercase">바로가기</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/50 transition-colors hover:text-white">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-wider text-primary uppercase">회사정보</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li>사업자번호: {SITE.businessNumber}</li>
              <li>{SITE.bank}</li>
              <li>{SITE.bankAccount}</li>
              <li>예금주: {SITE.bankHolder}</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-wider text-primary uppercase">연락처</h4>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-3 text-sm text-white/50 hover:text-primary">
                  <Phone className="h-4 w-4 shrink-0" /> {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/50">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <a
                  href={SITE.maps.googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  {SITE.address}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-col gap-2">
              <ChannelButton href={FOOTER_CHANNELS[3].href} variant="kakao" className="w-full !text-xs">
                {CHANNEL_LABELS.kakao}
              </ChannelButton>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-white/30">© {new Date().getFullYear()} 철거의 모든것. All rights reserved.</p>
          <p className="text-xs text-white/30">{SITE.domain}</p>
        </div>
      </Container>
    </footer>
  );
}
