import type { Metadata } from "next";
import { AboutPhotos } from "@/components/AboutPhotos";
import { Container } from "@/components/Container";
import { TeamCards } from "@/components/TeamCards";
import { about, aboutHero, aboutHeroLine, faq, pages } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: pages.about.title },
  description: pages.about.description,
};

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[88vh] items-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutHero})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"
          aria-hidden="true"
        />
        <Container className="relative py-20 sm:py-28">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">About</p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-tight sm:text-5xl sm:leading-none lg:text-6xl">Ebrima Jaiteh</h1>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-white/90">{aboutHeroLine}</p>
        </Container>
      </section>
      <section className="border-b border-black/10">
        <Container className="grid items-stretch gap-8 py-16 sm:gap-12 sm:py-24 md:grid-cols-2">
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl sm:text-5xl">Who he is</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md md:aspect-auto md:h-full">
            <AboutPhotos />
          </div>
        </Container>
      </section>
      <section className="border-b border-black/10 bg-ash-light">
        <Container className="py-16 sm:py-20">
          <h2 className="text-center text-3xl sm:text-4xl">Team</h2>
          <TeamCards />
        </Container>
      </section>
      <section>
        <Container className="py-16 sm:py-20">
          <h2 className="text-3xl sm:text-4xl">FAQ</h2>
          <div className="mt-8 max-w-3xl divide-y divide-black/10 border-y border-black/10">
            {faq.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="cursor-pointer text-lg font-medium">{item.question}</summary>
                <p className="mt-3 max-w-2xl leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
