import Image from "next/image";
import { Container } from "@/components/Container";
import { JoinGallery } from "@/components/JoinGallery";
import { formats, heroImage, heroLine, levels, subjects, teaching, whyJoin } from "@/content/site";

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[88vh] items-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"
          aria-hidden="true"
        />
        <Container className="relative py-20 sm:py-28">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">The Gambia</p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-none sm:text-6xl">Ebexfx</h1>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-white/90">{heroLine}</p>
          <div className="mt-10">
            <JoinGallery onDark />
          </div>
        </Container>
      </section>

      <section className="bg-ash text-black">
        <Container className="py-16 sm:py-24">
          <h2 className="text-center text-4xl text-gold sm:text-5xl">Why join Ebexfx</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2">
            {whyJoin.map((reason, index) => (
              <li key={reason} className="border-t border-black/15 pt-5">
                <p className="text-sm text-gold">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-3 text-lg leading-relaxed">{reason}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-ash-light">
        <Container className="py-16 sm:py-24">
          <h2 className="text-center text-4xl sm:text-5xl">What the academy teaches</h2>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6">
            {subjects.map((subject) => (
              <li key={subject.name} className="min-w-0 rounded-md bg-white p-5 shadow-sm sm:p-8">
                <h3 className="text-xl sm:text-2xl">{subject.name}</h3>
                <p className="mt-3 leading-relaxed">{subject.line}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-ash-dark text-black">
        <Container className="grid gap-6 py-16 sm:grid-cols-2 sm:py-24">
          {levels.map((level) => (
            <article key={level.title} className="border border-black/10 bg-ash-light p-6 sm:p-8">
              <Image src={level.icon} alt="" width={84} height={84} className="mix-blend-multiply" />
              <h2 className="mt-6 text-3xl sm:text-4xl">{level.title}</h2>
              <p className="mt-4 max-w-md leading-relaxed">{level.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-ash-light">
        <Container className="grid gap-6 py-16 sm:grid-cols-2 sm:py-24">
          {formats.map((format) => (
            <article key={format.title} className="border border-black/15 bg-white p-6 sm:p-8">
              <Image src={format.icon} alt="" width={84} height={84} className="mix-blend-multiply" />
              <h2 className="mt-6 text-3xl sm:text-4xl">{format.title}</h2>
              <p className="mt-4 max-w-md leading-relaxed">{format.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-ash-dark text-black">
        <Container className="grid gap-8 py-16 sm:py-24 md:grid-cols-[auto_1fr] md:items-center">
          <Image
            src="/icons/icon-language.jpg"
            alt=""
            width={96}
            height={96}
            className="mix-blend-multiply"
          />
          <div>
            <h2 className="text-4xl sm:text-5xl">How he teaches</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed">{teaching}</p>
          </div>
        </Container>
      </section>

      <section className="bg-ash-light">
        <Container className="py-16 sm:py-24">
          <h2 className="max-w-2xl text-4xl sm:text-5xl">Ask about a class</h2>
          <p className="mt-4 max-w-xl leading-relaxed">
            Write to Ebrima Jaiteh about a beginner class or an advanced class, online or in person.
          </p>
          <div className="mt-8">
            <JoinGallery />
          </div>
        </Container>
      </section>
    </>
  );
}
