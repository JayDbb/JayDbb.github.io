import Image from "next/image";
import type { NowPrint } from "@/content/site";

export function PrintCard({
  print,
  tilt,
  widthClass,
}: {
  print: NowPrint;
  tilt: string;
  widthClass: string;
}) {
  const card = (
    <figure className={`relative ${widthClass} ${tilt}`}>
      <div className="photo-print relative w-full">
        <div
          className="relative w-full overflow-hidden"
          style={{
            aspectRatio: print.aspect ?? "3/4",
            backgroundColor: print.background,
          }}
        >
          <Image
            src={print.src}
            alt={print.alt}
            fill
            sizes="(max-width: 768px) 200px, 240px"
            className={
              print.fit === "contain"
                ? "object-contain object-center p-2.5"
                : "object-cover object-center"
            }
          />
        </div>
      </div>
      {print.caption ? (
        <figcaption className="mt-1.5 text-center font-hand text-[0.95rem] leading-none text-graphite rotate-[-2deg] sm:text-base">
          {print.caption}
        </figcaption>
      ) : null}
    </figure>
  );

  if (print.href) {
    return (
      <a
        href={print.href}
        target="_blank"
        rel="noopener noreferrer"
        className="hover-ring block transition-opacity hover:opacity-85"
        aria-label={print.alt}
      >
        {card}
      </a>
    );
  }

  return card;
}
