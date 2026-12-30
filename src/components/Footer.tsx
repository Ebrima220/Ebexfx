import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/BrandMark";
import { Container } from "@/components/Container";
import { brand, contact, footerDescription, footerLine, nav, socials } from "@/content/site";

const icons: Record<(typeof socials)[number]["name"], ReactNode> = {
  WhatsApp: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
      <path d="M12 3a8.7 8.7 0 0 0-7.5 13L3 21l5.2-1.4A8.7 8.7 0 1 0 12 3zm4.3 12.2c-.2.5-1 .9-1.4 1-.4.1-.9.1-1.4-.1-.3-.1-.7-.2-1.2-.5-2.1-.9-3.5-3-3.6-3.2-.1-.1-.9-1.2-.9-2.2s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .4.4.2.5.6 1.6.7 1.7.1.1.1.3 0 .4-.1.2-.2.3-.3.4l-.3.3c-.1.1-.2.2-.1.4.1.2.6.9 1.2 1.5.8.7 1.5.9 1.7 1 .2.1.3.1.4 0 .1-.1.5-.6.7-.8.1-.2.3-.2.5-.1.2.1 1.2.6 1.4.7.2.1.3.2.4.3.1.2 0 .6-.2 1.1z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
      <path d="M14.2 21v-7h2.3l.4-2.6h-2.7V9.6c0-.8.2-1.3 1.4-1.3H17V6.1A18 18 0 0 0 14.9 6c-2.1 0-3.5 1.3-3.5 3.6v1.8H9v2.6h2.4V21h2.8z" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
      <path d="M14 4c.4 2.4 1.8 4 4.2 4.3v2.4a6.6 6.6 0 0 1-4.1-1.4v6.4a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.6a3.1 3.1 0 1 0 2.2 3V4H14z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
      <path d="M21 8.2a3 3 0 0 0-2.1-2.1C17.2 5.6 12 5.6 12 5.6s-5.2 0-6.9.5A3 3 0 0 0 3 8.2 31 31 0 0 0 2.5 12 31 31 0 0 0 3 15.8a3 3 0 0 0 2.1 2.1c1.7.5 6.9.5 6.9.5s5.2 0 6.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-3.8 31 31 0 0 0-.5-3.8zM10.4 14.8V9.2L15.2 12l-4.8 2.8z" />
    </svg>
  ),
};

const columnTitle = "text-xs uppercase tracking-[0.18em] text-gold";

export function Footer() {
  return (
    <footer className="mt-auto w-full bg-black text-white">
      <Container className="grid items-start gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[minmax(0,1.6fr)_minmax(8rem,10rem)_minmax(0,1fr)] lg:gap-x-16 lg:py-20">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 text-2xl font-medium leading-none text-gold">
            <BrandMark className="h-9 w-9" />
            {brand}
          </Link>
          <p className="mt-6 max-w-md leading-relaxed text-white/80">{footerDescription}</p>
          <dl className="mt-10 grid max-w-md grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-x-6 gap-y-4 text-sm">
            <dt className={columnTitle}>Address</dt>
            <dd className="text-white/90">{contact.address}</dd>
            <dt className={columnTitle}>Email</dt>
            <dd className="min-w-0">
              <a className="break-words text-white/90 hover:text-white" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </dd>
            <dt className={columnTitle}>Phone</dt>
            <dd>
              <a className="text-white/90 hover:text-white" href={`tel:${contact.phoneTel}`}>
                {contact.phoneDisplay}
              </a>
            </dd>
          </dl>
        </div>
        <div className="grid grid-cols-1 gap-10 lg:contents">
        <div className="order-2 lg:order-none">
          <p className={columnTitle}>Pages</p>
          <ul className="mt-6 space-y-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex items-center text-white/90 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="order-1 lg:order-none">
          <p className={columnTitle}>Social</p>
          <ul className="mt-6 space-y-4">
            {socials.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="group inline-flex items-center gap-3 text-white/90 hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-gold/50 text-gold group-hover:bg-gold group-hover:text-black">
                    {icons[item.name]}
                  </span>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </Container>
      <div className="border-t border-white/15">
        <Container className="py-6 text-sm text-white/70">
          <p>{footerLine}</p>
        </Container>
      </div>
    </footer>
  );
}
