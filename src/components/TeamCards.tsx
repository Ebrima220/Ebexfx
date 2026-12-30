import Image from "next/image";
import { team } from "@/content/site";

export function TeamCards() {
  return (
    <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {team.map((member, index) => (
        <li
          key={`${member.name}-${index}`}
          className="flex min-h-64 flex-col border border-black/10 bg-white p-5 shadow-sm sm:min-h-80 sm:p-6 lg:min-h-96"
        >
          <Image
            src="/icons/icon-team.jpg"
            alt=""
            width={72}
            height={72}
            className="mix-blend-multiply"
          />
          <h3 className="mt-6 text-xl sm:text-2xl">{member.name}</h3>
          <p className="mt-3 text-sm leading-relaxed">{member.description}</p>
        </li>
      ))}
    </ul>
  );
}
