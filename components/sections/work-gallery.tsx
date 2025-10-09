"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

import { displayFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";

const galleryItems = [
  {
    id: "sunlit-living-atelier",
    title: "Sunlit Living Atelier",
    location: "Ballygunge",
    description:
      "Rounded seating, linen drapery, and layered lighting shape a serene lounge for unhurried mornings.",
    image: "/wgliving.jpeg",
    layoutClass: "sm:col-span-6 lg:col-span-7 lg:row-span-2",
  },
  {
    id: "panoramic-lounge",
    title: "Panoramic Lounge Suite",
    location: "Salt Lake",
    description:
      "A wraparound sofa frames city views, softened by wool rugs and sculptural side tables.",
    image: "/wgliving2.jpeg",
    layoutClass: "sm:col-span-6 lg:col-span-5",
  },
  {
    id: "resonant-dining",
    title: "Resonant Dining Gallery",
    location: "New Town",
    description:
      "Fluted walls, pendant cascades, and a smoked-oak table cultivate a culinary theatre for gatherings.",
    image: "/wgdining.jpeg",
    layoutClass: "sm:col-span-6 lg:col-span-5 lg:row-span-2",
  },
  {
    id: "terracotta-kitchen",
    title: "Terracotta Chef's Kitchen",
    location: "Hindustan Park",
    description:
      "Clay-toned cabinetry and brass hardware pair with open shelving for everyday rituals on display.",
    image: "/wgkitchen.jpeg",
    layoutClass: "sm:col-span-6 lg:col-span-7",
  },
  {
    id: "canopy-bedroom",
    title: "Canopy Bedroom Retreat",
    location: "Alipore",
    description:
      "A soaring headboard, layered neutrals, and diffused bedside glow invite restful evenings.",
    image: "/wgbedroom.jpeg",
    layoutClass: "sm:col-span-6 lg:col-span-4",
  },
  {
    id: "twin-suite",
    title: "Twin Suite Haven",
    location: "Tollygunge",
    description:
      "Mirrored millwork and twin pendants compose a playful, balanced retreat for siblings.",
    image: "/wgbedroom2.jpeg",
    layoutClass: "sm:col-span-6 lg:col-span-4",
  },
  {
    id: "gallery-bedroom",
    title: "Gallery Bedroom Studio",
    location: "Park Circus",
    description:
      "Curated art, sage walls, and a bespoke study nook create a hybrid space for rest and reflection.",
    image: "/wgbedroompainting.jpeg",
    layoutClass: "sm:col-span-6 lg:col-span-4",
  },
  {
    id: "sofa-niche",
    title: "Sofa Niche Library",
    location: "Prince Anwar Shah Road",
    description:
      "Textured upholstery and concealed lighting define a reading corner for quiet interludes.",
    image: "/wgsofa.jpeg",
    layoutClass: "sm:col-span-6 lg:col-span-8",
  },
  {
    id: "wardrobe-suite",
    title: "Wardrobe Suite Lounge",
    location: "Lake Gardens",
    description:
      "Custom cabinetry, mirrored portals, and ambient lighting make daily dressing feel indulgent.",
    image: "/wgwardrobe.jpeg",
    layoutClass: "sm:col-span-6 lg:col-span-4",
  },
];

type WorkGallerySectionProps = {
  mode?: "home" | "page";
};

export function WorkGallerySection({ mode = "home" }: WorkGallerySectionProps) {
  const isPage = mode === "page";

  return (
    <section
      id={isPage ? undefined : "work"}
      className={cn(
        "relative mx-auto max-w-6xl px-6",
        isPage ? "pb-20 pt-16" : "pb-16"
      )}
    >
      <div
        className="absolute inset-0 -z-10 rounded-[4rem] bg-gradient-to-br from-[#fde7c4]/50 via-[#fff3dc]/65 to-[#f6d1a4]/45 blur-[90px]"
        aria-hidden="true"
      />

      <div className="space-y-8 rounded-[3rem] border border-[#f2d5aa] bg-[#fff6e8]/95 px-6 py-10 text-[#5b4633] shadow-[0_25px_60px_-35px_rgba(124,51,14,0.42)] sm:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9c4a17]">
              Portfolio Showcase
            </span>
            <h2
              className={cn(
                displayFont.className,
                "text-3xl text-[#7c330e] sm:text-4xl"
              )}
            >
              Our craft across Kolkata
            </h2>
            <p className="text-sm leading-relaxed sm:text-base">
              Explore a curated mix of residences, studios, and café concepts.
              Each vignette brings together bespoke joinery, lighting, and
              textures that feel lived-in from the very first day.
            </p>
          </div>
          {isPage ? (
            <div className="flex gap-3 flex-wrap text-xs font-semibold uppercase tracking-[0.28em] text-[#7c330e]">
              <span className="rounded-full border border-[#f2d5aa] bg-[#fff1dc] px-4 py-2">
                Residences
              </span>
              <span className="rounded-full border border-[#f2d5aa] bg-[#fff1dc] px-4 py-2">
                Commercial
              </span>
              <span className="rounded-full border border-[#f2d5aa] bg-[#fff1dc] px-4 py-2">
                Turnkey
              </span>
            </div>
          ) : (
            <Link
              href="/workgallery"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#b4742e] px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#9c4a17] transition hover:bg-[#f6ddba]"
            >
              View full gallery
            </Link>
          )}
        </div>

        <div className="grid auto-rows-[210px] gap-4 sm:grid-cols-12 sm:auto-rows-[240px] lg:gap-5 lg:auto-rows-[260px]">
          {galleryItems.map((item, index) => (
            <motion.article
              key={item.id}
              className={cn(
                "group relative overflow-hidden rounded-[2.5rem] border border-[#f2d5aa] bg-[#fff8ec]/80 shadow-[0_20px_45px_-25px_rgba(124,51,14,0.35)]",
                item.layoutClass
              )}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: "easeOut",
              }}
            >
              <Image
                src={item.image}
                alt={`${item.title} — ${item.location}`}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                priority={index < 2}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2e1a0f]/70 via-[#2e1a0f]/25 to-transparent transition duration-500 group-hover:from-[#2e1a0f]/80" />
              <div className="absolute inset-x-0 bottom-0 space-y-2 px-5 pb-6 text-[#fef7eb]">
                <h3
                  className={cn(
                    displayFont.className,
                    "text-xl text-[#f7e4cf]"
                  )}
                >
                  {item.title}
                </h3>
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.28em] text-[#f3d4a9]">
                  {item.location}
                </p>
                <p className="text-xs leading-5 text-[#fdefd8] sm:text-[0.8rem]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {isPage ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2.5rem] border border-[#f2d5aa] bg-[#fff3dd]/90 px-6 py-5 text-sm leading-relaxed">
            <p className="max-w-3xl text-[#5b4633]">
              Each project is the result of close collaboration with homeowners,
              architects, and artisans. We manage the journey—from early
              sketches to a spotless install—so every space stays functional,
              soulful, and future-ready.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#9c4a17] px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#fef7eb] shadow-sm shadow-[#a26c3d]/15 transition hover:-translate-y-0.5 hover:bg-[#7c330e]"
            >
              Start a project
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
