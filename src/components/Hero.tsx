import Image from "next/image";
import { site } from "@/content/site";
import { Container } from "@/components/Container";
import { PencilCircle } from "@/components/doodles/PencilCircle";
import { PencilUnderline } from "@/components/doodles/PencilUnderline";

export function Hero() {
  const { greeting, intro, annotation, circledWord } = site.hero;
  const parts = intro.split(circledWord);
  const before = parts[0] ?? intro;
  const after = parts.length > 1 ? parts.slice(1).join(circledWord) : "";
  const hasCircled = intro.includes(circledWord);

  return (
    <Container
      as="section"
      id="top"
      className="relative pb-10 pt-10 sm:pb-12 sm:pt-14 md:pb-14 md:pt-16"
      aria-labelledby="hero-heading"
    >
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:gap-8 lg:gap-10">
        <div className="relative min-w-0">
          <h1
            id="hero-heading"
            className="animate-fade-up font-serif text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.98] tracking-tight text-ink"
          >
            {greeting.includes(",") ? (
              <>
                <span className="italic">
                  {greeting.slice(0, greeting.indexOf(","))}
                </span>
                <span>{greeting.slice(greeting.indexOf(","))}</span>
              </>
            ) : (
              greeting
            )}
          </h1>

          <p
            className="animate-fade-up mt-5 max-w-[34ch] font-sans text-base leading-relaxed text-ink-soft sm:mt-6 sm:text-lg"
            style={{ animationDelay: "100ms" }}
          >
            {before}
            {hasCircled ? (
              <span className="relative inline-block px-0.5">
                {circledWord}
                <PencilCircle
                  animate
                  className="pointer-events-none absolute -left-2.5 -right-2.5 -top-1.5 bottom-[-0.45rem] h-[calc(100%+0.9rem)] w-[calc(100%+1.25rem)] text-pencil"
                />
              </span>
            ) : null}
            {after}
          </p>

          <div
            className="animate-fade-up relative mt-6 sm:mt-7"
            style={{ animationDelay: "220ms" }}
          >
            <p className="inline-block font-hand text-[1.35rem] leading-none text-graphite rotate-[-2.5deg] sm:text-[1.55rem]">
              {annotation}
            </p>
            <PencilUnderline
              animate
              variant="wobbly"
              className="mt-1 h-3 w-44 text-accent sm:w-52"
            />
          </div>
        </div>

        <div
          className="animate-fade-up relative mx-auto w-full max-w-[220px] md:mx-0 md:mt-2 md:max-w-[250px] md:justify-self-end lg:max-w-[270px]"
          style={{ animationDelay: "160ms" }}
        >
          {site.showPhoto ? (
            <figure className="relative origin-center [transform:rotate(2deg)_translateZ(0)]">
              <div className="photo-print relative aspect-[1226/1294]">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src={site.photoSrc}
                    alt={site.photoAlt}
                    fill
                    sizes="(max-width: 768px) 440px, 560px"
                    quality={95}
                    className="object-cover object-center"
                    priority
                  />
                </div>
              </div>
              <figcaption className="mt-2.5 pl-1 font-hand text-lg text-graphite rotate-[-1.5deg] sm:text-xl">
                {site.photoAnnotation}
              </figcaption>
            </figure>
          ) : (
            <div
              className="photo-print relative aspect-[3/4] rotate-[2deg]"
              aria-hidden="true"
            >
              <p className="flex h-full items-center justify-center px-6 text-center font-hand text-lg leading-tight text-graphite-light rotate-[-3deg]">
                photo goes here
              </p>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
