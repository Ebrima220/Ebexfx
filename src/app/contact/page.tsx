import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { contactAside, contactHero, contactHeroLine, pages } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: pages.contact.title },
  description: pages.contact.description,
};

export default function ContactPage() {
  return (
    <>
      <section className="relative flex min-h-[88vh] items-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${contactHero})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"
          aria-hidden="true"
        />
        <Container className="relative py-20 sm:py-28">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Contact</p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-tight sm:text-5xl sm:leading-none lg:text-6xl">Ask about a class</h1>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-white/90">{contactHeroLine}</p>
        </Container>
      </section>
      <section>
        <Container className="grid items-start gap-12 py-16 sm:py-20 md:grid-cols-2">
          <div>
            <h2 className="text-4xl sm:text-5xl">Before you write</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed">
              {contactAside.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
