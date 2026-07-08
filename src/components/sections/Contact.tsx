"use client";

import { CHANNEL_LABELS, SITE, socialLinks } from "@/lib/constants";
import { quoteSchema, type QuoteFormData } from "@/lib/schemas";
import { ChannelButton } from "@/components/ui/channel-button";
import { Button } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Bot, ImagePlus, Loader2, MapPin, Phone, Send, X } from "lucide-react";

export function Contact() {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [aiEstimate, setAiEstimate] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      hasWaste: "yes",
      needsRestoration: "no",
      needsSubsidy: "no",
    },
  });

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const combined = [...files, ...selected].slice(0, 10);
    setFiles(combined);
    setPreviews(combined.map((f) => URL.createObjectURL(f)));
  };

  const removeFile = (i: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== i));
    setPreviews((prev) => prev.filter((_, idx) => idx !== i));
  };

  const onSubmit = async (data: QuoteFormData) => {
    const formData = new FormData();
    Object.entries(data).forEach(([k, v]) => formData.append(k, v ?? ""));
    files.forEach((f) => formData.append("files", f));

    const res = await fetch("/api/quote", { method: "POST", body: formData });
    const result = await res.json();
    if (result.success) {
      setSubmitted(true);
      setAiEstimate(result.aiEstimate ?? null);
      reset();
      setFiles([]);
      setPreviews([]);
    }
  };

  const field = (label: string, children: React.ReactNode, error?: string) => (
    <div>
      <label className="mb-2 block text-xs font-medium text-muted">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );

  return (
    <Section id="contact" background="white">
      <Container>
        <SectionHeader
          label="Contact"
          title="무료 견적 신청"
          description="현장 사진을 첨부하시면 AI가 1차 견적을 안내해 드립니다."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <form onSubmit={handleSubmit(onSubmit)} className="card-premium space-y-5 p-8">
              <div className="flex items-center gap-2 text-primary">
                <Bot className="h-5 w-5" />
                <span className="text-sm font-semibold">AI 견적 시스템</span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {field("이름 *", (
                  <input {...register("name")} className="input-field" placeholder="홍길동" />
                ), errors.name?.message)}
                {field("연락처 *", (
                  <input {...register("phone")} className="input-field" placeholder="010-0000-0000" />
                ), errors.phone?.message)}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {field("주소 *", (
                  <input {...register("address")} className="input-field" placeholder="부산 연제구 ..." />
                ), errors.address?.message)}
                {field("평수", (
                  <input {...register("area")} className="input-field" placeholder="예: 33평" />
                ))}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {field("업종 *", (
                  <select {...register("businessType")} className="input-field">
                    <option value="">선택</option>
                    {["상가", "사무실", "병원", "공장", "학원", "카페", "식당", "주택", "기타"].map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                ), errors.businessType?.message)}
                {field("철거 종류 *", (
                  <select {...register("demolitionType")} className="input-field">
                    <option value="">선택</option>
                    {["상가철거", "사무실철거", "원상복구", "폐기물처리", "전체철거", "부분철거"].map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                ), errors.demolitionType?.message)}
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                {field("폐기물 여부", (
                  <select {...register("hasWaste")} className="input-field">
                    <option value="yes">있음</option>
                    <option value="no">없음</option>
                  </select>
                ))}
                {field("원상복구", (
                  <select {...register("needsRestoration")} className="input-field">
                    <option value="no">불필요</option>
                    <option value="yes">필요</option>
                  </select>
                ))}
                {field("지원금 상담", (
                  <select {...register("needsSubsidy")} className="input-field">
                    <option value="no">불필요</option>
                    <option value="yes">필요</option>
                  </select>
                ))}
              </div>

              {field("희망 일정", (
                <input {...register("preferredDate")} type="date" className="input-field" />
              ))}

              {field("문의 내용", (
                <textarea {...register("message")} rows={4} className="input-field resize-none" placeholder="현장 규모, 철거 범위 등" />
              ))}

              <div>
                <label className="mb-2 block text-xs font-medium text-muted">현장 사진 (최대 10장)</label>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-accent p-8 transition-colors hover:border-primary/50">
                  <ImagePlus className="h-8 w-8 text-muted/40" />
                  <span className="mt-2 text-sm text-muted">클릭하여 사진 업로드</span>
                  <input type="file" accept="image/*" multiple onChange={handleFiles} className="hidden" />
                </label>
                {previews.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {previews.map((src, i) => (
                      <div key={i} className="group relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt="" className="h-16 w-16 rounded-lg object-cover" />
                        <button type="button" onClick={() => removeFile(i)} className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100">
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? <><Loader2 className="h-5 w-5 animate-spin" /> 분석 중...</> : <><Send className="h-5 w-5" /> 무료견적 신청</>}
              </Button>

              {submitted && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-secondary">
                  견적 신청이 완료되었습니다. 24시간 내 연락드리겠습니다.
                </div>
              )}
              {aiEstimate && (
                <div className="rounded-xl border border-border bg-accent p-5">
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
                    <Bot className="h-4 w-4" /> AI 1차 견적
                  </p>
                  <p className="whitespace-pre-line text-sm text-muted">{aiEstimate}</p>
                </div>
              )}
            </form>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="space-y-6">
              <div className="card-premium p-8">
                <h3 className="text-lg font-semibold text-secondary">빠른 상담</h3>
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
                  <ChannelButton
                    href={`tel:${SITE.phoneTel}`}
                    variant="phone"
                    external={false}
                    icon={<Phone className="h-5 w-5" />}
                    className="w-full"
                  >
                    전화 상담
                  </ChannelButton>
                  <ChannelButton href={socialLinks.kakaoChannel} variant="kakao" className="w-full">
                    {CHANNEL_LABELS.kakao}
                  </ChannelButton>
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
