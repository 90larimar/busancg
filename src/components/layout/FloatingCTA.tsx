"use client";

import { CHANNEL_LABELS, SITE, socialLinks } from "@/lib/constants";
import { ChannelButton } from "@/components/ui/channel-button";
import { MessageCircle, Phone } from "lucide-react";

export function FloatingCTA() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      <ChannelButton
        href={socialLinks.kakaoChannel}
        variant="kakao"
        icon={<MessageCircle className="h-5 w-5" />}
        className="!rounded-full !px-4 !py-3 shadow-premium-lg"
      >
        <span className="hidden sm:inline">{CHANNEL_LABELS.kakao}</span>
        <span className="sm:hidden">카톡</span>
      </ChannelButton>
      <ChannelButton
        href={`tel:${SITE.phoneTel}`}
        variant="phone"
        external={false}
        icon={<Phone className="h-5 w-5" />}
        className="!rounded-full !px-4 !py-3 shadow-premium-lg"
      >
        <span className="hidden sm:inline">{CHANNEL_LABELS.phone}</span>
        <span className="sm:hidden">전화</span>
      </ChannelButton>
    </div>
  );
}
