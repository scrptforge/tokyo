"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Hammer, Sparkles, ShieldCheck } from "lucide-react";

import { displayFont } from "@/lib/fonts";

type ServiceCluster = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  icon: ReactNode;
  services: string[];
};

const serviceClusters: ServiceCluster[] = [
  {
    id: "residential",
    label: "Residences",
    eyebrow: "Signature homes",
    title: "Warm, functional homes crafted around your rituals",
    description:
      "From entrance foyers to tucked-in reading corners, every element is fabricated to slip into your lifestyle while keeping maintenance light.",
    highlights: [
      "Modular kitchens with quartz, acrylic, and PU options",
      "Walk-in wardrobes with bespoke storage choreography",
      "Soft furnishings, lighting, and styling to complete the story",
    ],
    icon: <Sparkles className="h-4 w-4" />,
    services: ["Modular Kitchen", "Wardrobes", "Sofas", "False Ceiling"],
  },
  {
    id: "commercial",
    label: "Commercial",
    eyebrow: "Workspaces & retail",
    title: "Precision-built work nooks that stay productive",
    description:
      "We engineer office environments, cafés, and boutique stores that balance brand presence with ergonomic comfort and durability.",
    highlights: [
      "Reception counters, workstations, and collaborative zones",
      "Acoustic treatments, partitions, and conference rooms",
      "Material palettes curated for heavy usage and easy upkeep",
    ],
    icon: <Hammer className="h-4 w-4" />,
    services: ["Office Furniture", "Interior Solution", "Doors", "Wall Paint"],
  },
  {
    id: "turnkey",
    label: "Turnkey",
    eyebrow: "End-to-end delivery",
    title: "A single partner from blueprint to move-in day",
    description:
      "We coordinate design, fabrication, civil work, and finishing so you enjoy a predictable schedule with meticulous quality checks.",
    highlights: [
      "Dedicated project manager with milestone tracking",
      "Factory-finished modules for swift, dust-free installs",
      "Post-handover care kit and on-call support team",
    ],
    icon: <ShieldCheck className="h-4 w-4" />,
    services: ["Home Furniture", "Doors", "Wall Paint", "and more"],
  },
];

const valueProps = [
  {
    icon: <Hammer className="h-6 w-6 text-[#9c4a17]" />,
    title: "Factory-finished precision",
    blurb:
      "Industrial-grade finishing, PU coating, and seamless installation for spotless results.",
    shade: "from-[#f2d5aa]/70 via-[#fce3bf]/80 to-[#f7d19b]/70",
  },
  {
    icon: <Sparkles className="h-6 w-6 text-[#9c4a17]" />,
    title: "Timeless, personal design",
    blurb:
      "Tailored concepts that reflect your lifestyle while balancing form and function.",
    shade: "from-[#f2d5aa]/60 via-[#fce3bf]/70 to-[#f7d19b]/60",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-[#9c4a17]" />,
    title: "Built to last",
    blurb:
      "Premium materials, layered quality checks, and dependable after-care guidance.",
    shade: "from-[#f2d5aa]/50 via-[#fce3bf]/60 to-[#f7d19b]/50",
  },
];

export function ServicesSection() {
  const [activeClusterId, setActiveClusterId] = useState<string>(
    serviceClusters[0].id
  );

  const activeCluster = useMemo(
    () =>
      serviceClusters.find((cluster) => cluster.id === activeClusterId) ??
      serviceClusters[0],
    [activeClusterId]
  );

  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 pb-16">
      <div
        className="absolute inset-0 -z-10 rounded-[4rem] bg-gradient-to-br from-[#fde7c4]/45 via-[#fff3dc]/60 to-[#f5cfa3]/35 blur-[90px]"
        aria-hidden="true"
      />

      <div className="flex gap-6 rounded-[3rem] border border-[#f2d5aa] bg-[#fff6e8]/95 p-6 sm:gap-10 sm:p-8 lg:grid-cols-[1.1fr_0.95fr] lg:p-12 text-[#5b4633] shadow-[0_25px_60px_-35px_rgba(124,51,14,0.38)]">
        <div className="flex  gap-8">
          <div>
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f9d98b]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#9c4a17]">
                <Hammer className="h-4 w-4" /> Turnkey interior studio
              </span>
              <h2
                className={`${displayFont.className} text-3xl text-[#7c330e] sm:text-4xl`}
              >
                Services shaped around your space
              </h2>
              <p className="max-w-xl text-sm leading-relaxed sm:text-base">
                Select a focus area to see how our designers, engineers, and
                craftsmen orchestrate every detail—from early sketches to final
                styling.
              </p>
            </div>

            <div className="rounded-[2.5rem] bg-[#fff0dc]/80 p-4 sm:p-5">
              <div className="flex flex-wrap gap-3">
                {serviceClusters
                  .flatMap((cluster) => cluster.services)
                  .map((service, index) => (
                    <motion.span
                      key={`${service}-${index}`}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.35,
                        delay: index * 0.03,
                        ease: "easeOut",
                      }}
                      className="rounded-full border border-[#e4b876] bg-[#fff7eb] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#7c330e] shadow-sm shadow-[#deab61]/25"
                    >
                      {service}
                    </motion.span>
                  ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-[#fef4e6]/90 p-4 sm:p-5 lg:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#bb7a33]">
                Explore focus areas
              </span>
            </div>
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {serviceClusters.map((cluster) => {
                const isActive = cluster.id === activeCluster.id;

                return (
                  <button
                    key={cluster.id}
                    type="button"
                    onClick={() => setActiveClusterId(cluster.id)}
                    className="relative whitespace-nowrap rounded-full border border-[#f2d5aa] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#9c4a17] transition hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d89855]/60"
                    aria-pressed={isActive}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="services-tab-pill"
                        className="absolute inset-0 rounded-full bg-[#f3d4a9]"
                        transition={{
                          type: "spring",
                          bounce: 0.25,
                          duration: 0.45,
                        }}
                      />
                    ) : null}
                    <span className="relative z-10 inline-flex items-center gap-2 text-[#7c330e]">
                      {cluster.icon}
                      {cluster.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-[2.25rem] border border-[#f3dfc0] bg-white/90 p-5 shadow-sm shadow-[#a26c3d]/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCluster.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="space-y-4"
                >
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#bb7a33]">
                    {activeCluster.eyebrow}
                  </span>
                  <h3
                    className={`${displayFont.className} text-2xl text-[#7c330e] sm:text-3xl`}
                  >
                    {activeCluster.title}
                  </h3>
                  <p className="text-sm leading-relaxed sm:text-base">
                    {activeCluster.description}
                  </p>
                  <ul className="space-y-2 text-sm sm:text-base">
                    {activeCluster.highlights.map((highlight, index) => (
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
      </div>
    </section>
  );
}
