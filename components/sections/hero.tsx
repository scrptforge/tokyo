"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Palette, Sparkles, ShieldCheck, Hammer } from "lucide-react";

import { displayFont } from "@/lib/fonts";

const testimonials = [
  {
    quote: "Their styling turned our apartment into a calm retreat we never want to leave.",
    name: "Meera & Rohan",
    location: "Ballygunge",
    position: "-top-6 left-2 sm:-top-8 sm:-left-16",
    delay: 0.15,
  },
  {
    quote: "Every cabinet and panel feels handcrafted just for us.",
    name: "Ananya",
    location: "Salt Lake",
    position: "bottom-4 -right-4 sm:-bottom-6 sm:-right-16",
    delay: 0.25,
  },
  {
    quote: "They balanced tradition and modern lines perfectly in our studio.",
    name: "Kenji",
    location: "New Town",
    position: "top-1/2 -translate-y-1/2 right-2 sm:right-[-4.5rem]",
    delay: 0.35,
  },
];

export function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="absolute left-[-10rem] top-[-8rem] h-72 w-72 rounded-full bg-[#f1d9b1] blur-[80px] sm:h-96 sm:w-96" />
      <div className="absolute right-[-12rem] top-1/4 h-[22rem] w-[22rem] rounded-full bg-[#f7d6a4] blur-[100px]" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-12 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f9d98b]/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#9c4a17]">
              <Palette className="h-4 w-4" /> Crafted in Kolkata
            </span>
            <h1
              className={`${displayFont.className} text-4xl leading-tight text-[#7c330e] sm:text-5xl lg:text-6xl`}
            >
              Interiors that are timeless, elegant, and unmistakably you.
            </h1>
            <p className="max-w-xl text-base text-[#5b4633] sm:text-lg">
              Tokyo Crafted delivers end-to-end interior design experiences—from concept to installation—crafted by designers and craftsmen who live for detail, durability, and personality.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#contact"
                className="rounded-full bg-[#9c4a17] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#fef7eb] shadow-lg shadow-[#9c4a17]/20 transition hover:-translate-y-0.5 hover:bg-[#7c330e]"
              >
                Book a walkthrough
              </Link>
              <Link
                href="#services"
                className="rounded-full border border-[#b4742e] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#9c4a17] transition hover:bg-[#f6ddba]"
              >
                Explore services
              </Link>
            </div>
            
          </div>

          <div className="relative flex items-center justify-center h-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative h-full"
            >
              <motion.div
                className="relative overflow-hidden rounded-[3rem] border border-[#f2d5aa] bg-[#fef5e5]/90 p-4 shadow-[0_30px_80px_-35px_rgba(124,51,14,0.5)] h-full"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="pointer-events-none absolute inset-0 rounded-[3rem] bg-gradient-to-br from-[#fce5c6] via-[#f9d8a5] to-[#f5c98c] opacity-60" />
                <div className="relative overflow-hidden rounded-[2.5rem] h-full">
                  <Image
                    src="/hs1.png"
                    alt="Tokyo Crafted signature interior"
                    width={520}
                    height={720}
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
              </motion.div>
            </motion.div>

            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.name}
                className={`pointer-events-none absolute max-w-[220px] rounded-3xl border border-[#f2d5aa] bg-[#fff6ea]/95 p-4 text-xs text-[#7c330e] shadow-lg shadow-[#a26c3d]/15 backdrop-blur ${testimonial.position}`}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: testimonial.delay, duration: 0.4, ease: "easeOut" }}
              >
                <p className="font-medium leading-snug">&ldquo;{testimonial.quote}&rdquo;</p>
                <span className="mt-3 block text-[0.65rem] uppercase tracking-[0.35em] text-[#9c4a17]/70">
                  &mdash; {testimonial.name}, {testimonial.location}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
{/* 
        <div className="grid gap-6 rounded-[2.75rem] border border-[#f2d5aa] bg-[#fff7eb]/90 p-8 text-[#5b4633] md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f9d98b]/80">
              <Sparkles className="h-6 w-6 text-[#9c4a17]" />
            </div>
            <h3 className="text-lg font-semibold text-[#7c330e]">Signature Aesthetic</h3>
            <p className="text-sm">
              Blending global design cues with Kolkata&rsquo;s warmth for rooms that feel curated yet personal.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f9d98b]/80">
              <Hammer className="h-6 w-6 text-[#9c4a17]" />
            </div>
            <h3 className="text-lg font-semibold text-[#7c330e]">Factory Finish</h3>
            <p className="text-sm">
              Advanced machining, PU coating, and quality control deliver precision installs with minimal disruption.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f9d98b]/80">
              <ShieldCheck className="h-6 w-6 text-[#9c4a17]" />
            </div>
            <h3 className="text-lg font-semibold text-[#7c330e]">Built to Last</h3>
            <p className="text-sm">
              Durable materials, meticulous joinery, and after-care guidance keep every project performing for years.
            </p>
          </div>
        </div> */}
      </div>
    </section>
  );
}
