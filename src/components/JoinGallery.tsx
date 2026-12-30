import Link from "next/link";

export function JoinGallery({ onDark = false }: { onDark?: boolean }) {
  const galleryClass = onDark
    ? "border border-white text-white"
    : "border border-black text-black";

  return (
    <div className="grid w-full max-w-xl grid-cols-1 gap-3 md:grid-cols-2">
      <Link
        href="/contact"
        className="flex min-h-12 w-full items-center justify-center rounded-md bg-gold px-4 py-3 text-center text-sm tracking-wide text-black"
      >
        Join
      </Link>
      <Link
        href="/gallery"
        className={`flex min-h-12 w-full items-center justify-center rounded-md px-4 py-3 text-center text-sm tracking-wide ${galleryClass}`}
      >
        Gallery
      </Link>
    </div>
  );
}
