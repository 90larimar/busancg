"use client";

import { CHANNEL_LABELS, SITE, socialLinks } from "@/lib/constants";
import { SITE_IMAGES, LOGOS } from "@/lib/images";
import { ChannelButton } from "@/components/ui/channel-button";
import { Container } from "@/components/ui/layout";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-white pt-[72px] lg:pt-20">
      <Container className="grid min-h-[calc(100vh-72px)] items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-label"
          >
            부산·경남 철거 전문기업
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="heading-display mt-5 text-balance"
          >
            철거부터 폐기물,
            <br />
            원상복구,
            <br />
            <span className="text-primary">철거지원금까지</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-body mt-7"
          >
            원스톱 프리미엄 철거 서비스 — 부산·경남 전 지역
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <ChannelButton href={socialLinks.kakaoChannel} variant="kakao" className="!px-8 !py-4">
              {CHANNEL_LABELS.kakao}
              <ArrowRight className="h-4 w-4" />
            </ChannelButton>
            <ChannelButton
              href={`tel:${SITE.phoneTel}`}
              variant="phone"
              external={false}
              icon={<Phone className="h-4 w-4" />}
              className="!px-8 !py-4"
            >
              {CHANNEL_LABELS.phone}
            </ChannelButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-premium-lg">
            <Image
              src={SITE_IMAGES.heroMain}
              alt="철거 현장 전문 작업"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="absolute -top-4 -right-2 hidden md:block">
            <Image
              src={LOGOS.symbol}
              alt="철모 심볼"
              width={72}
              height={72}
              className="drop-shadow-lg"
            />
          </div>

          <div className="absolute -bottom-6 -left-4 grid grid-cols-3 gap-3 md:-left-8">
            {[
              { value: "250+", label: "Completed" },
              { value: "98%", label: "Customer" },
              { value: "24H", label: "Consulting" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass-light min-w-[100px] px-4 py-4 text-center md:min-w-[120px] md:px-5"
              >
                <p className="text-xl font-bold text-secondary md:text-2xl">{stat.value}</p>
                <p className="mt-1 text-[10px] font-medium tracking-wider text-muted uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
