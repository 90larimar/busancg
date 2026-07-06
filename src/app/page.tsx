import { Hero } from "@/components/sections/Hero";
import { WhyUs } from "@/components/sections/WhyUs";
import { Numbers } from "@/components/sections/Numbers";
import { Portfolio } from "@/components/sections/Portfolio";
import { Services } from "@/components/sections/Services";
import { Subsidy } from "@/components/sections/Subsidy";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Gallery } from "@/components/sections/Gallery";
import { FAQ } from "@/components/sections/FAQ";
import { About } from "@/components/sections/About";
import { CTA } from "@/components/sections/CTA";
import { Contact } from "@/components/sections/Contact";
import { getReviews, getFAQ, getGallery, getSettings } from "@/lib/data";

export default async function HomePage() {
  const [reviews, faq, gallery, settings] = await Promise.all([
    getReviews(),
    getFAQ(),
    getGallery(),
    getSettings(),
  ]);

  return (
    <>
      <Hero />
      <WhyUs />
      <Numbers />
      <Portfolio />
      <Services />
      <Subsidy />
      <Process />
      <Reviews items={reviews} />
      <Gallery items={gallery} />
      <FAQ items={faq} />
      <About imageUrl={settings.representativeImage} />
      <CTA />
      <Contact />
    </>
  );
}
