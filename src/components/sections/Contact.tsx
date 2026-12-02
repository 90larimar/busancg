import { CHANNEL_LABELS, SITE, socialLinks } from "@/lib/constants";
import { ChannelButton } from "@/components/ui/channel-button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <Section id="contact" background="white">
      <Container>
        <SectionHeader
          label="Contact"
          title="무료 견적 상담"
          description="전화 또는 카카오톡으로 문의해 주세요. 현장 방문 후 정확한 견적을 안내해 드립니다."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="card-premium space-y-6 p-6 sm:p-8">
              <div>
                <h3 className="text-lg font-semibold text-secondary">견적 문의</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  현장 지역, 대략적인 평수, 철거 범위와 희망 일정을 알려 주세요.
                  현장 사진은 카카오톡 채팅에서 보내실 수 있습니다.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <ChannelButton
                  href={`tel:${SITE.phoneTel}`}
                  variant="phone"
                  external={false}
                  icon={<Phone className="h-5 w-5" aria-hidden="true" />}
                >
                  전화 {SITE.phone}
                </ChannelButton>
                <ChannelButton href={socialLinks.kakaoChannel} variant="kakao">
                  {CHANNEL_LABELS.kakao}
                </ChannelButton>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="space-y-6">
              <div className="card-premium p-8">
                <h3 className="text-lg font-semibold text-secondary">업체 정보</h3>
                <p className="mt-3 flex items-start gap-2 text-sm text-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <a
                    href={SITE.maps.googleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-secondary"
                  >
                    {SITE.address}
                  </a>
                </p>
                <div className="mt-6 space-y-3">
                  <ChannelButton href={socialLinks.naverBlogPrimary} variant="outline" className="w-full">
                    {CHANNEL_LABELS.blogPrimary}
                  </ChannelButton>
                  <ChannelButton href={socialLinks.youtube} variant="outline" className="w-full">
                    {CHANNEL_LABELS.youtube}
                  </ChannelButton>
                </div>
              </div>
              <div className="card-premium overflow-hidden">
                <div className="flex items-center gap-2 border-b border-border p-4">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-secondary">오시는 길</span>
                </div>
                <div className="aspect-video bg-accent">
                  <iframe title="Google Maps" src={SITE.maps.googleEmbed} className="h-full w-full border-0" loading="lazy" />
                </div>
              </div>
              <div className="card-premium overflow-hidden">
                <div className="flex items-center gap-2 border-b border-border p-4">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-secondary">네이버 지도</span>
                </div>
                <div className="aspect-video bg-accent">
                  <iframe title="Naver Map" src={SITE.maps.naverEmbed} className="h-full w-full border-0" loading="lazy" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
