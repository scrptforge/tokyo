"use client";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { displayFont } from "@/lib/fonts";

const faqs = [
  {
    question: "What services do you offer?",
    answer: "We specialize in interior design, space planning, and custom furniture creation. From concept to completion, we handle everything to transform your space into a personalized masterpiece."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary depending on scope and complexity. A standard residential interior design project typically takes 4-8 weeks for design phase, plus 2-6 weeks for implementation."
  },
  {
    question: "Do you work with existing furniture?",
    answer: "Absolutely! We can incorporate your existing pieces or recommend complementary items. Our goal is to create cohesive spaces that reflect your style and budget."
  },
  {
    question: "What's your design process?",
    answer: "We start with a consultation to understand your vision, followed by concept development, detailed planning, and execution. You'll receive mood boards, 3D renderings, and regular updates throughout."
  },
  {
    question: "Do you provide 3D visualizations?",
    answer: "Yes, we create detailed 3D renderings to help you visualize the final result before any work begins. This ensures you're completely satisfied with the design direction."
  },
  {
    question: "What's your pricing structure?",
    answer: "Our pricing depends on project scope. We offer transparent quotes after initial consultation. Contact us for a personalized estimate based on your specific needs."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="mx-auto max-w-6xl px-6 py-20">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className={`${displayFont.className} text-3xl text-[#7c330e] sm:text-4xl mb-4`}>
          Frequently Asked Questions
        </h2>
        <p className="text-[#5b4633] text-lg">
          Everything you need to know about working with Tokyo Crafted
        </p>
      </motion.div>

      <motion.div
        className="space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className="rounded-2xl border border-[#e8bc7a] bg-gradient-to-r from-[#fef7eb] to-[#f6ddba] overflow-hidden"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[#f2c07d]/20 transition-colors"
            >
              <span className="font-semibold text-[#7c330e] text-lg">{faq.question}</span>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-5 h-5 text-[#7c330e]" />
              </motion.div>
            </button>
            <motion.div
              initial={false}
              animate={{
                height: openIndex === index ? "auto" : 0,
                opacity: openIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-4 text-[#5b4633]">
                {faq.answer}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}