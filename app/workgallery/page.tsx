import Link from "next/link";

import { bodyFont, displayFont } from "@/lib/fonts";
import { Navbar } from "@/components/navbar";
import { WorkGallerySection } from "@/components/sections/work-gallery";
import { ContactSection } from "@/components/sections/contact";
import { FooterSection } from "@/components/sections/footer";

export default function WorkGalleryPage() {
  return (
    <div className={`${bodyFont.className} min-h-screen bg-[#f8e9d2] text-[#5b4633]`}>
      <Navbar />
      <main>
        <section className="relative overflow-hidden pb-16 pt-12">
          <div className="absolute left-[-8rem] top-[-6rem] h-64 w-64 rounded-full bg-[#f1d9b1] blur-[90px] sm:h-80 sm:w-80" />
          <div className="absolute right-[-6rem] top-20 h-56 w-56 rounded-full bg-[#f7d6a4] blur-[100px] sm:right-[-10rem] sm:h-72 sm:w-72" />

          <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-6 px-6 text-center">
            <span className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#f9d98b]/70 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#9c4a17]">
              Our Portfolio
            </span>
            <h1 className={`${displayFont.className} text-4xl text-[#7c330e] sm:text-5xl`}>
              Spaces shaped for lasting stories
            </h1>
            <p className="mx-auto max-w-3xl text-sm leading-relaxed sm:text-base">
              Browse a cross-section of residences, studios, and hospitality spaces we&apos;ve crafted across Kolkata. Each vignette reflects conversations with clients, on-ground craftsmanship, and an obsession with finish.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.28em]">
              <Link
                href="/#services"
                className="rounded-full border border-[#b4742e] px-6 py-3 text-[#9c4a17] transition hover:bg-[#f6ddba]"
              >
                Explore services
              </Link>
              <Link
                href="/#contact"
                className="rounded-full bg-[#9c4a17] px-6 py-3 text-[#fef7eb] shadow-lg shadow-[#9c4a17]/20 transition hover:-translate-y-0.5 hover:bg-[#7c330e]"
              >
                Plan your project
              </Link>
            </div>
          </div>
        </section>

        <WorkGallerySection mode="page" />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}
