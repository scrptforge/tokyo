"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { Hammer, ShieldCheck, Sparkles, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { displayFont } from "@/lib/fonts";

type AboutTab = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
};

type TestimonialBubble = {
  quote: string;
  gradient: string;
};

const aboutTabs: AboutTab[] = [
  {
    id: "philosophy",
    label: "Philosophy",
    eyebrow: "Design philosophy",
    title: "Spaces that feel unmistakably you",
    description:
      "Design is never surface level for us. We begin with how you live, unwind, host, and dream so every room captures your rhythm.",
    highlights: [
      "Collaborative workshops to uncover rituals, art, and heirlooms that matter",
      "Balanced palettes drawn from Kolkata's warmth with global influences",
      "Tailor-made layouts that flow effortlessly from morning coffee to midnight ideas",
    ],
    icon: Sparkles,
  },
  {
    id: "craft",
    label: "Craft",
    eyebrow: "Factory-finished precision",
    title: "Craftsmanship refined by technology",
    description:
      "Every cabinet, panel, and profile is built in controlled environments so on-site work stays swift, dust-free, and exact.",
    highlights: [
      "Advanced machining with PU coating for velvet-smooth finishes",
      "Pre-assembled modules that install cleanly within tight timelines",
      "Rigorous inspections that double-check grain matching, tolerances, and hardware",
    ],
    icon: Hammer,
  },
  {
    id: "impact",
    label: "Impact",
    eyebrow: "Trusted outcomes",
    title: "Craft backed by measurable results",
    description:
      "From studio apartments to sprawling homes, our team delivers spaces that keep aging gracefully long after handover.",
    highlights: [
      "100+ Kolkata projects, spanning residences, work nooks, and boutique stores",
      "Dedicated after-care playbooks so finishes stay resilient",
      "Repeat collaborations driven by client referrals and shared pride",
    ],
    icon: ShieldCheck,
  },
];

const testimonials: TestimonialBubble[] = [
  {
    quote:
      "Their site-finished installations were flawless thanks to the factory polish. We moved in without the usual dust and delays.",
    gradient:
      "linear-gradient(135deg, rgba(242, 213, 170, 0.76), rgba(252, 227, 191, 0.86), rgba(247, 209, 155, 0.78))",
  },
  {
    quote:
      "Tokyo Crafted truly believes your space should reflect your personality and lifestyle—inspiring, functional, and built to last.",
    gradient:
      "linear-gradient(135deg, rgba(242, 213, 170, 0.68), rgba(252, 227, 191, 0.78), rgba(247, 209, 155, 0.7))",
  },

  {
    quote:
      "From concept to completion, they made our home renovation a seamless experience. Highly recommend their attention to detail.",
    gradient:
      "linear-gradient(135deg, rgba(242, 213, 170, 0.55), rgba(252, 227, 191, 0.64), rgba(247, 209, 155, 0.54))",
  },
];

export function AboutSection() {
  const [activeTabId, setActiveTabId] = useState<string>(aboutTabs[0].id);

  const activeTab = useMemo(
    () => aboutTabs.find((tab) => tab.id === activeTabId) ?? aboutTabs[0],
    [activeTabId]
  );

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 mb-12">
      <div
        className="absolute inset-0 -z-10 rounded-[4rem] bg-gradient-to-br from-[#f8e0c1]/40 via-[#fef2dc]/60 to-[#f4cfa0]/30 blur-[90px] opacity-80"
        aria-hidden="true"
      />
      <div className="grid gap-6 sm:gap-8 lg:gap-10 rounded-[3rem] border border-[#f2d5aa] bg-[#fff7eb]/95 p-6 sm:p-8 lg:p-10 shadow-[0_25px_60px_-35px_rgba(92,59,30,0.45)] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-8 text-[#5b4633]">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9c4a17]">
              About Us
            </span>
            <h2
              className={`${displayFont.className} text-3xl text-[#7c330e] sm:text-4xl`}
            >
              Interior design with thoughtful storytelling
            </h2>
            <p className="max-w-xl text-sm leading-relaxed sm:text-base">
              Explore how Tokyo Crafted blends conversation, craft, and care to
              shape spaces that stay relevant for years.
            </p>
          </div>

          <div className="rounded-[2.25rem] bg-[#fef4e6]/90">
            <div
              className="flex flex-wrap gap-2 sm:gap-3 overflow-x-auto whitespace-nowrap pb-2 sm:pb-3 lg:pb-4 [--scrollbar-padding:0px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
            >
              {aboutTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === activeTab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className="relative flex-shrink-0 cursor-pointer overflow-hidden rounded-full border border-[#f2d5aa] px-5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-[#9c4a17] transition hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d89855]/60 sm:px-6 sm:text-xs"
                    aria-pressed={isActive}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="about-tab-pill"
                        className="absolute inset-0 bg-[#f3d4a9]"
                        transition={{
                          type: "spring",
                          bounce: 0.25,
                          duration: 0.45,
                        }}
                      />
                    ) : null}
                    <span className="relative z-10 inline-flex items-center gap-2 text-[#7c330e]">
                      <Icon className="h-[0.95rem] w-[0.95rem]" />
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 sm:mt-5 lg:mt-6 rounded-[2rem] border border-[#f3dfc0] bg-white/90 p-4 sm:p-5 lg:p-6 shadow-sm shadow-[#a26c3d]/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="space-y-4"
                >
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#bb7a33]">
                    {activeTab.eyebrow}
                  </span>
                  <h3
                    className={`${displayFont.className} text-2xl text-[#7c330e] sm:text-3xl`}
                  >
                    {activeTab.title}
                  </h3>
                  <p className="text-sm leading-relaxed sm:text-base">
                    {activeTab.description}
                  </p>
                  <ul className="space-y-3 text-sm sm:text-base">
                    {activeTab.highlights.map((highlight, index) => (
                      <motion.li
                        key={highlight}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.18 + index * 0.05,
                          duration: 0.3,
                        }}
                        className="flex items-start gap-3 text-[#5b4633]"
                      >
                        <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#d89855]" />
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:gap-6 p-4 sm:p-6 lg:p-8 text-[#5b4633] lg:min-h-full">
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#9c4a17]">
            What clients feel
          </h3>
          <div className="flex flex-col gap-3 sm:gap-4 lg:flex-1">
            {testimonials.map((testimonial, index) => {
              const bubbleGradient = testimonial.gradient;

              return (
                <motion.div
                  key={testimonial.quote}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  className="relative rounded-3xl border border-[#f2d5aa]/65 p-6 text-[#5b4633] shadow-lg shadow-[#a26c3d]/15 sm:p-7 lg:flex-1 lg:p-8"
                  style={{ background: bubbleGradient }}
                >
                  <blockquote className="text-sm leading-6 sm:text-base">
                    <p>&ldquo;{testimonial.quote}&rdquo;</p>
                  </blockquote>
                  {/* Message bubble tail */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-3 bottom-8 h-5 w-5 rotate-45 rounded-md"
                    style={{
                      background: bubbleGradient,
                      boxShadow: "0 12px 25px -18px rgba(162, 108, 61, 0.45)",
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
          <Link
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#9c4a17] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#fef7eb] transition hover:bg-[#7c330e] sm:w-auto sm:self-start"
          >
            Plan your project
            <Users className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
