import Image from "next/image";
import Link from "next/link";

import logo from "@/public/logo.png";
import { displayFont } from "@/lib/fonts";

const quickLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Gallery", href: "/workgallery" },
  { label: "Contact", href: "/#contact" },
];

const contactDetails = [
  {
    label: "Studio",
    value: "302 Orbit Heights, New Town, Kolkata",
  },
  {
    label: "Email",
    value: "hello@tokyocrafted.com",
    href: "mailto:hello@tokyocrafted.com",
  },
  {
    label: "Phone",
    value: "+91 99999 99999",
    href: "tel:+919999999999",
  },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Pinterest", href: "https://www.pinterest.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
];

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden bg-[#f5cf9e]/60 text-[#5b4633]">
      <div className="absolute left-[-6rem] top-[-4rem] h-64 w-64 rounded-full bg-[#f1d9b1] blur-[100px]" />
      <div className="absolute right-[-8rem] bottom-[-4rem] h-72 w-72 rounded-full bg-[#f7d6a4] blur-[110px]" />

      <div className="relative z-10 mx-auto  px-6 py-16">
        <div className="flex flex-col gap-12 rounded-[3rem] border border-[#f2d5aa] bg-[#fff6e8]/90 px-8 py-12 shadow-[0_25px_60px_-35px_rgba(124,51,14,0.35)] lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <Image
                src={logo.src}
                alt="Tokyo Crafted logo"
                width={200}
                height={48}
                className="h-14 w-auto"
                priority
              />
              <p className="text-sm leading-relaxed sm:text-base">
                Factory-finished interiors that weave Kolkata&apos;s warmth with global design cues. Crafted for everyday rituals and lifelong memories.
              </p>
            </div>
            <Link
              href="/workgallery"
              className="inline-flex items-center gap-2 rounded-full bg-[#9c4a17] px-6 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#fef7eb] shadow-sm shadow-[#a26c3d]/15 transition hover:-translate-y-0.5 hover:bg-[#7c330e]"
            >
              View our projects
            </Link>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:gap-12">
            <div className="space-y-4">
              <h3 className={`${displayFont.className} text-2xl text-[#7c330e]`}>
                Stay in the loop
              </h3>
              <p className="max-w-sm text-sm leading-relaxed sm:text-base">
                Receive quarterly project drops, material stories, and invites to walkthroughs across the city.
              </p>
              <form className="flex max-w-md flex-col gap-3 sm:flex-row">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="Email address"
                  className="w-full rounded-full border border-[#f2d5aa] bg-white/90 px-5 py-3 text-sm text-[#5b4633] outline-none transition focus:border-[#d89855] focus:ring-2 focus:ring-[#d89855]/40"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-[#9c4a17] px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#fef7eb] transition hover:-translate-y-0.5 hover:bg-[#7c330e]"
                >
                  Join
                </button>
              </form>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm uppercase tracking-[0.25em] text-[#7c330e] sm:gap-12">
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-[#9c4a17]">Navigate</h4>
                <ul className="space-y-3 text-[0.75rem] sm:text-xs">
                  {quickLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="transition hover:text-[#9c4a17]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-[#9c4a17]">Connect</h4>
                <ul className="space-y-3 text-[0.75rem] sm:text-xs">
                  {socialLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="transition hover:text-[#9c4a17]"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <h4 className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9c4a17]">
                Visit & reach out
              </h4>
              <ul className="space-y-3 text-[0.85rem]">
                {contactDetails.map((detail) => (
                  <li key={detail.label}>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#b4742e]">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <Link
                        href={detail.href}
                        className="text-sm text-[#5b4633] transition hover:text-[#9c4a17]"
                      >
                        {detail.value}
                      </Link>
                    ) : (
                      <p className="text-sm text-[#5b4633]">{detail.value}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-[2rem] border border-[#f2d5aa] bg-[#fff2dc]/80 px-6 py-4 text-xs uppercase tracking-[0.28em] text-[#9c4a17] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Tokyo Crafted Interiors. All rights reserved.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="#" className="transition hover:text-[#7c330e]">
                Privacy policy
              </Link>
              <span aria-hidden="true" className="text-[#b4742e]">
                •
              </span>
              <Link href="#" className="transition hover:text-[#7c330e]">
                Terms of service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
