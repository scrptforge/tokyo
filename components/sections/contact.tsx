"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";

import { displayFont } from "@/lib/fonts";

export function ContactSection() {
  return (
    <motion.section
      id="contact"
      className="mx-auto max-w-6xl px-6 pb-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="rounded-[3rem] border border-[#e8bc7a] bg-gradient-to-br from-[#fbdbaa] via-[#f7cf95] to-[#f2c07d] p-10 text-center text-[#5b4633] shadow-[0_25px_55px_-30px_rgba(124,51,14,0.45)]">
        <motion.div
          className="mx-auto max-w-3xl space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          <motion.h2
            className={`${displayFont.className} text-3xl text-[#7c330e] sm:text-4xl`}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            Ready to shape your next space?
          </motion.h2>
          <motion.p
            className="text-base"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            Share your floor plan, inspiration, or simply an idea. Our team will craft a personalised walkthrough with mood boards, material palettes, and a transparent project roadmap.
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-4 text-sm font-semibold uppercase tracking-[0.25em]"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            <motion.a
              href="mailto:hello@tokyocrafted.com"
              className="flex items-center gap-2 rounded-full bg-[#7c330e] px-6 py-3 text-[#fef7eb] transition hover:-translate-y-0.5 hover:bg-[#63270b]"
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 },
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={16} />
              hello@tokyocrafted.com
            </motion.a>
            <motion.a
              href="tel:+919999999999"
              className="flex items-center gap-2 rounded-full border border-[#7c330e] px-6 py-3 text-[#7c330e] transition hover:bg-[#f6ddba]"
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 },
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone size={16} />
              +91 99999 99999
            </motion.a>
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 },
              }}
            >
              <Link
                href="https://maps.app.goo.gl/"
                className="flex items-center gap-2 rounded-full border border-[#7c330e] px-6 py-3 text-[#7c330e] transition hover:bg-[#f6ddba]"
              >
                <MapPin size={16} />
                Visit Studio
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
