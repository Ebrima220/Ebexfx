import Image from "next/image";
import { aboutPhotos } from "@/content/site";

export function AboutPhotos() {
  return (
    <div className="absolute inset-0 bg-ash">
      {aboutPhotos.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={
            index === 0
              ? "Placeholder photo beside the description of Ebrima Jaiteh. Replace with his photo."
              : ""
          }
          fill
          sizes="(min-width: 768px) 36rem, 100vw"
          priority={index === 0}
          className={`about-frame object-cover${index === 0 ? " is-first" : ""}`}
          style={{ animationDelay: `${index * 20}s` }}
        />
      ))}
    </div>
  );
}
