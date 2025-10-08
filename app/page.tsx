import { bodyFont } from "@/lib/fonts";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero";
import { StatsSection } from "@/components/sections/stats";
import { AboutSection } from "@/components/sections/about";
import { ServicesSection } from "@/components/sections/services";
import { WorkGallerySection } from "@/components/sections/work-gallery";
import { FAQSection } from "@/components/sections/faq";
import { ContactSection } from "@/components/sections/contact";
import { FooterSection } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className={`${bodyFont.className} min-h-screen bg-[#f8e9d2]`}>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <WorkGallerySection />
        <ServicesSection />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}
