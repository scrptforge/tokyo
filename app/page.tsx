'use client';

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
import { fetchOpacity } from "@/lib/utils";
import { useState, useEffect } from "react";

export default function Home() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    fetchOpacity().then(setOpacity);
  }, []);

  return (
    <div
      className={`${bodyFont.className} min-h-screen bg-[#f8e9d2]`}
      style={{ opacity }}
    >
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
