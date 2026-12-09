import Image from "next/image";
import { site, type NowPrint } from "@/content/site";
import { Container } from "@/components/Container";
import { FadeIn } from "@/components/FadeIn";
import { Waveform } from "@/components/doodles/Waveform";
import { PencilUnderline } from "@/components/doodles/PencilUnderline";

function PrintCard({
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
            sizes="(max-width: 768px) 200px, 220px"
            quality={90}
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
        className="block transition-opacity hover:opacity-85"
        aria-label={print.alt}
      >
        {card}
      </a>
    );
  }

  return card;
}

export function Now() {
  const featured = site.now.items.find((item) => item.featured);
  const rest = site.now.items.filter((item) => !item.featured);
  const prints = site.now.prints ?? [];

  // Controlled zigzag: left / right / left — no overlap so captions stay visible
  const layouts = [
    { tilt: "rotate-[-4deg]", width: "w-[9.5rem] sm:w-[10.5rem]", align: "self-start" },
    { tilt: "rotate-[3deg]", width: "w-[11rem] sm:w-[12rem]", align: "self-end" },
    { tilt: "rotate-[5deg]", width: "w-[9rem] sm:w-[10rem]", align: "self-start ml-3" },
  ];

  return (
    <Container
      as="section"
      id="now"
      className="relative py-10 sm:py-12 md:py-14"
      aria-labelledby="now-heading"
    >
      <FadeIn>
        <div
          className={`relative ${prints.length ? "grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(13rem,0.38fr)] md:items-start md:gap-12" : "max-w-3xl"}`}
        >
          <div className="min-w-0">
            <div className="relative">
              <p
                className="mb-1 font-hand text-xl text-graphite rotate-[-4deg] sm:absolute sm:-top-6 sm:right-0 sm:mb-0 sm:text-2xl md:right-auto md:left-[min(100%,28rem)]"
                aria-hidden="true"
              >
                right now
                <PencilUnderline
                  variant="double"
                  className="mt-0.5 h-3.5 w-[4.5rem] text-accent"
                />
              </p>

              <h2
                id="now-heading"
                className="font-serif text-[1.85rem] tracking-tight text-ink sm:text-3xl md:text-[2.15rem]"
              >
                {site.now.heading}
              </h2>
            </div>

            {featured ? (
              <div className="relative mt-6 border-y border-line py-5 sm:mt-7 sm:py-6">
                <Waveform className="mb-3 h-7 w-20 text-pencil opacity-75 sm:absolute sm:right-0 sm:top-5 sm:mb-0" />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-serif text-xl text-ink sm:text-[1.45rem]">
                    {featured.name}
                  </h3>
                  {featured.status ? (
                    <span className="font-hand text-base text-accent">
                      {featured.status}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 max-w-[52ch] font-sans text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">
                  {featured.description}
                </p>
                <p
                  className="mt-2 font-hand text-base text-graphite rotate-[-1deg]"
                  aria-hidden="true"
                >
                  personal project
                </p>
              </div>
            ) : null}

            <ul
              className={`divide-y divide-line ${featured ? "mt-1 border-b border-line" : "mt-6 border-y border-line"}`}
            >
              {rest.map((item) => (
                <li key={item.name} className="py-3.5 sm:py-4">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline font-serif text-lg text-ink sm:text-xl"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <h3 className="font-serif text-lg text-ink sm:text-xl">
                        {item.name}
                      </h3>
                    )}
                    {item.status ? (
                      <span className="font-hand text-sm text-graphite">
                        {item.status}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 max-w-[58ch] font-sans text-sm leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {prints.length ? (
            <aside
              className="mx-auto flex w-full max-w-[15.5rem] flex-col gap-3 md:mx-0 md:mt-1 md:max-w-[15rem]"
              aria-label="Related marks"
            >
              {prints.map((print, index) => {
                const layout = layouts[index] ?? layouts[0];
                return (
                  <div key={print.src} className={layout.align}>
                    <PrintCard
                      print={print}
                      tilt={layout.tilt}
                      widthClass={layout.width}
                    />
                  </div>
                );
              })}
            </aside>
          ) : null}
        </div>
      </FadeIn>
    </Container>
  );
}
