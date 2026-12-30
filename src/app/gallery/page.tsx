import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { galleries, galleryHero, galleryHeroLine, pages } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: pages.gallery.title },
  description: pages.gallery.description,
};

export default function GalleryPage() {
  return (
    <>
      <section className="relative flex min-h-[88vh] items-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${galleryHero})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"
          aria-hidden="true"
        />
        <Container className="relative py-20 sm:py-28">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Gallery</p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
            <span className="block">Class photos</span>
            <span className="mt-2 block text-gold">and trades photos</span>
          </h1>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-white/90">{galleryHeroLine}</p>
        </Container>
      </section>
      {galleries.map((group) => (
        <section key={group.id} id={group.id} className="border-b border-black/10 last:border-b-0">
          <Container className="py-16 sm:py-20">
            <h2 className="text-4xl sm:text-5xl">{group.title}</h2>
            <p className="mt-4 max-w-xl leading-relaxed">{group.text}</p>
            {group.images.length === 0 ? (
              <div className="mt-10 flex min-h-56 items-end border border-black/15 p-6">
                <p className="text-sm">Photos will be added here.</p>
              </div>
            ) : (
              <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-4">
                {group.images.map((image) => (
                  <li key={image.src} className="relative aspect-[3/2] border border-black/15">
                    <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(min-width: 768px) 25vw, 100vw" />
                  </li>
                ))}
              </ul>
            )}
          </Container>
        </section>
      ))}
    </>
  );
}
