"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { Container } from "@/components/Container";
import { brand, nav } from "@/content/site";

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openOn, setOpenOn] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  if (openOn !== pathname) {
    setOpenOn(pathname);
    setOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      const next = window.scrollY > 8;
      setScrolled((current) => (current === next ? current : next));
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bar = scrolled
    ? "border-white/15 bg-[#3a3a38] text-white"
    : "border-gold bg-white text-black";
  const menuPanel = scrolled ? "border-white/15 bg-[#3a3a38]" : "border-black/10 bg-white";

  return (
    <header className={`sticky top-0 z-20 border-b transition-colors duration-200 ${bar}`}>
      <Container className="relative flex items-center justify-between gap-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold leading-none">
          <BrandMark priority />
          {brand}
        </Link>
        <button
          type="button"
          className={`border px-3 py-2 text-sm font-bold sm:hidden ${scrolled ? "border-white/30" : "border-black/15"}`}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          aria-label="Pages"
          className={
            open
              ? `absolute inset-x-0 top-full z-30 border-b px-5 py-4 sm:static sm:border-0 sm:bg-transparent sm:p-0 ${menuPanel}`
              : "hidden sm:block"
          }
        >
          <ul className="flex flex-col gap-3 sm:flex-row sm:gap-6">
            {nav.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`text-sm font-bold ${current ? "text-gold" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
