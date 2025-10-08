"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";

import { displayFont } from "@/lib/fonts";

type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

const stats: Stat[] = [
  { label: "Projects Delivered", value: 128, suffix: "+" },
  { label: "Years of Craftsmanship", value: 12 },
  { label: "Custom Pieces Installed", value: 940, suffix: "+" },
];

function AnimatedCounter({ value, suffix, start }: { value: number; suffix?: string; start: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!start || hasAnimated.current) {
      return;
    }

    hasAnimated.current = true;

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayValue(Math.round(value));
      return;
    }

    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [start, value]);

  return (
    <span>
      {displayValue.toLocaleString()}
      {suffix ? (
        <span className="ml-1 align-baseline text-2xl sm:text-3xl">{suffix}</span>
      ) : null}
    </span>
  );
}

export function StatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "0px 0px -100px" });

  return (
    <section ref={sectionRef} className="relative mx-auto max-w-6xl px-6 pb-16 pt-12 sm:pb-20 sm:pt-16">
      <div
        className="absolute inset-x-10 top-0 -z-10 h-[540px] rounded-[4rem] bg-[#f5d9ad]/50 blur-[120px] sm:inset-x-[5rem] sm:h-[480px]"
        aria-hidden="true"
      />

      <div className="space-y-8 rounded-[3rem] border border-[#f2d5aa] bg-[#fff8ec]/80 px-8 py-12 text-center text-[#5b4633] shadow-[0_25px_60px_-35px_rgba(92,59,30,0.35)] sm:px-14">
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9c4a17]">
            Our Impact
          </span>
          <h2 className={`${displayFont.className} text-3xl text-[#7c330e] sm:text-4xl`}>
            Numbers that back our craft
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base">
            Every statistic reflects a collaboration grounded in thoughtful design, precise execution, and enduring quality across homes and studios in Kolkata.
          </p>
        </div>

        <dl className="grid gap-6 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
              className="rounded-3xl border border-[#f2d5aa] bg-[#fff6ea]/80 px-4 py-6 text-center shadow-sm shadow-[#a26c3d]/10"
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b4742e]">
                {stat.label}
              </dt>
              <dd className={`${displayFont.className} mt-2 text-3xl text-[#7c330e] sm:text-4xl`}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} start={isInView} />
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
