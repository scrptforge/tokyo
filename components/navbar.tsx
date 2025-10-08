"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import logo from "@/public/logo.png";

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Gallery", href: "/workgallery" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeItem, setActiveItem] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const updateActiveItem = () => {
      if (pathname === "/workgallery") {
        setActiveItem("Gallery");
      } else {
        const hash = window.location.hash;
        switch (hash) {
          case "#about":
            setActiveItem("About");
            break;
          case "#services":
            setActiveItem("Services");
            break;
          case "#work":
            setActiveItem("Work");
            break;
          case "#faq":
            setActiveItem("FAQ");
            break;
          case "#contact":
            setActiveItem("Contact");
            break;
          default:
            setActiveItem("");
        }
      }
    };

    updateActiveItem();
    window.addEventListener('hashchange', updateActiveItem);
    return () => window.removeEventListener('hashchange', updateActiveItem);
  }, [pathname]);

  return (
    <motion.header
      className="sticky top-0 z-50 bg-[#f8e9d2]/95 backdrop-blur border-b border-[#ebc189]"
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mx-auto flex max-w-9xl items-center justify-between gap-6 px-6 py-4">
  <Link href="/">
          <Image
            src={logo.src}
            alt="Tokyo Crafted logo"
            width={400}
            height={100}
            priority
          />
        </Link>
        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#9c4a17] sm:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 transition hover:bg-[#f6ddba] ${activeItem === item.label ? 'bg-[#ebc189]' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#contact"
          className="hidden rounded-full bg-[#9c4a17] px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#fef7eb] shadow-md shadow-[#9c4a17]/20 transition hover:-translate-y-0.5 hover:bg-[#7c330e] sm:inline-flex"
        >
          Book Call
        </Link>
      </div>
    </motion.header>
  );
}
