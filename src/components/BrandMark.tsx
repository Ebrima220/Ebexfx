import Image from "next/image";
import { logoSrc } from "@/content/site";

export function BrandMark({
  className = "h-7 w-7",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  if (logoSrc) {
    return <Image src={logoSrc} alt="" width={36} height={36} className={className} priority={priority} />;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className} text-gold`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M7 16V9M7 16v2M7 9V6M12 16V7M12 16v3M12 7V4M17 16v-5M17 16v2M17 11V8" />
      <path d="M5.5 9h3v7h-3zM10.5 7h3v9h-3zM15.5 8h3v8h-3z" />
    </svg>
  );
}
