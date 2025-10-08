"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

import { displayFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";

const galleryItems = [
  {
    id: "residence-serenity",
    title: "Serenity Studio Loft",
    location: "Ballygunge",
    description:
      "A layered living zone with textured walls, sculpted seating, and diffused lighting for slow evenings.",
    image: "/wg1.png",
    layoutClass: "sm:col-span-6 lg:col-span-7 lg:row-span-2",
  },
  {
    id: "heritage-dining",
    title: "Heritage Dining Suite",
    location: "Salt Lake",
    description:
      "Handcrafted joinery and brushed brass highlights anchor a dining space that bridges nostalgia and new rituals.",
    image: "/wg2.png",
    layoutClass: "sm:col-span-6 lg:col-span-5",
  },
  {
    id: "atelier-work",
    title: "Atelier Work Nook",
    location: "New Town",
    description:
      "Acoustic paneling and modular storage create a focus-friendly studio for illustrators and makers.",
    image: "/wg3.png",
    layoutClass: "sm:col-span-6 lg:col-span-5 lg:row-span-2",
  },
  {
    id: "artisan-bedroom",
    title: "Artisan Bedroom",
    location: "Park Street",
    description:
      "Warm timber grains, boucle textures, and a linen canopy tune this retreat for restorative sleep.",
    image: "/wg4.png",
    layoutClass: "sm:col-span-6 lg:col-span-7",
  },
  {
    id: "café-corner",
    title: "Neighbourhood Café",
    location: "Southern Avenue",
    description:
      "Curved counters, terrazzo floors, and custom lighting stage a welcoming café for all-day crowds.",
    image: "/wg5.png",
    layoutClass: "sm:col-span-6 lg:col-span-8",
  },
  {
    id: "reading-lounge",
    title: "Reading Lounge",
    location: "Eco Park",
    description:
      "Sunken seating and soft illumination frame a cocoon for long conversations and weekend reads.",
    image: "/wg6.png",
    layoutClass: "sm:col-span-6 lg:col-span-4",
  },

  {
    id: "wellness-studio",
    title: "Wellness Studio",
    location: "Rajarhat",
    description:
      "Minimal distractions and natural materials cultivate a space for mindful movement and meditation.",
    image: "/wg10.png",
    layoutClass: "sm:col-span-6 lg:col-span-4",
  },
  {
    id: "urban-terrace",
    title: "Urban Terrace",
    location: "Camac Street",
    description:
      "Weathered wood, climbing greens, and warm lighting transform a rooftop into an intimate garden escape.",
    image: "/wg9.png",
    layoutClass: "sm:col-span-6 lg:col-span-8",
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
            <div className="flex gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#7c330e]">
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
