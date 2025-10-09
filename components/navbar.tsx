"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import logo from "@/public/logo.png";

type NavItem = {
  label: string;
  href: string;
  sectionId?: string;
};

const navItems: NavItem[] = [
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Gallery", href: "/workgallery" },
  { label: "FAQ", href: "/#faq", sectionId: "faq" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeItem, setActiveItem] = useState<string>("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  const handleNavClick = useCallback(
    (label?: string) => {
      if (label) {
        setActiveItem(label);
      }
      closeMenu();
    },
    [closeMenu]
  );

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

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) {
        closeMenu();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [closeMenu]);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    if (pathname === "/workgallery") {
      setActiveItem("Gallery");
      return;
    }

    const sectionItems = navItems.filter((item) => item.sectionId);

    const updateActiveFromScroll = () => {
      if (pathname !== "/") {
        setActiveItem("");
        return;
      }

      const scrollOffset = 140;
      const scrollPosition = window.scrollY + scrollOffset;
      let currentLabel = "";

      for (const item of sectionItems) {
        if (!item.sectionId) continue;
        const section = document.getElementById(item.sectionId);
        if (!section) continue;

        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          currentLabel = item.label;
          break;
        }
      }

      if (!currentLabel && sectionItems.length > 0) {
        const firstItem = sectionItems[0];
        const lastItem = sectionItems[sectionItems.length - 1];
        const firstSection = firstItem.sectionId
          ? document.getElementById(firstItem.sectionId)
          : null;
        const lastSection = lastItem.sectionId
          ? document.getElementById(lastItem.sectionId)
          : null;

        if (firstSection && scrollPosition < firstSection.offsetTop) {
          currentLabel = firstItem.label;
        }

        if (lastSection) {
          const lastBottom = lastSection.offsetTop + lastSection.offsetHeight;
          if (scrollPosition >= lastBottom) {
            currentLabel = lastItem.label;
          }
        }
      }

      setActiveItem(currentLabel);
    };

    const raf = requestAnimationFrame(updateActiveFromScroll);
    updateActiveFromScroll();

    window.addEventListener("scroll", updateActiveFromScroll);
    window.addEventListener("resize", updateActiveFromScroll);
    window.addEventListener("hashchange", updateActiveFromScroll);
    window.addEventListener("popstate", updateActiveFromScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("resize", updateActiveFromScroll);
      window.removeEventListener("hashchange", updateActiveFromScroll);
      window.removeEventListener("popstate", updateActiveFromScroll);
    };
  }, [pathname]);

  return (
    <motion.header
      className="sticky top-0 z-50 bg-[#f8e9d2]/95 backdrop-blur border-b border-[#ebc189]"
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
	<Link href="/" className="flex items-center">
          <Image
            src={logo.src}
            alt="Tokyo Crafted logo"
            width={400}
            height={100}
            priority
            className="h-auto w-32 transition-all sm:w-44 lg:w-48"
          />
        </Link>

        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#9c4a17] sm:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => handleNavClick(item.label)}
              className={`rounded-full px-4 py-2 transition hover:bg-[#f6ddba] ${activeItem === item.label ? "bg-[#ebc189]" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/#contact"
            className="hidden rounded-full bg-[#9c4a17] px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#fef7eb] shadow-md shadow-[#9c4a17]/20 transition hover:-translate-y-0.5 hover:bg-[#7c330e] sm:inline-flex"
          >
            Contact
          </Link>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ebc189] bg-[#fef7eb] transition hover:border-[#9c4a17] hover:text-[#9c4a17] sm:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <span className="relative block h-4 w-5">
              <motion.span
                className="absolute left-0 block h-0.5 w-full bg-[#9c4a17]"
                animate={{
                  top: isMenuOpen ? "50%" : "0%",
                  rotate: isMenuOpen ? 45 : 0,
                }}
                style={{ originX: 0.2, originY: 0.4 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="absolute left-0 block h-0.5 w-full bg-[#9c4a17]"
                animate={{
                  opacity: isMenuOpen ? 0 : 1,
                }}
                style={{ top: "50%", transform: "translateY(-50%)" }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="absolute left-0 block h-0.5 w-full bg-[#9c4a17]"
                animate={{
                  bottom: isMenuOpen ? "50%" : "0%",
                  rotate: isMenuOpen ? -45 : 0,
                }}
                style={{ originX: 0.2, originY: 0.6 }}
                transition={{ duration: 0.3 }}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            key="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="sm:hidden"
          >
            <div className="border-t border-[#ebc189] bg-[#fef7eb]/95 backdrop-blur">
              <ul className="flex flex-col gap-2 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#9c4a17]">
                {navItems.map((item) => (
                  <li key={`${item.href}-mobile`}>
                    <Link
                      href={item.href}
                      onClick={() => handleNavClick(item.label)}
                      className={`block rounded-full px-4 py-3 transition hover:bg-[#f6ddba] ${activeItem === item.label ? "bg-[#ebc189]" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/#contact"
                    onClick={() => handleNavClick()}
                    className="mt-2 block rounded-full bg-[#9c4a17] px-4 py-3 text-center uppercase tracking-[0.25em] text-[#fef7eb] shadow-md shadow-[#9c4a17]/20 transition hover:-translate-y-0.5 hover:bg-[#7c330e]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
