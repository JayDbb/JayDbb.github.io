import { site } from "@/content/site";
import { Container } from "@/components/Container";
import { FadeIn } from "@/components/FadeIn";
import { ChessKnight } from "@/components/doodles/ChessKnight";
import { PencilUnderline } from "@/components/doodles/PencilUnderline";

export function About() {
  return (
    <Container
      as="section"
      id="about"
      className="relative py-10 sm:py-12 md:py-14"
      aria-labelledby="about-heading"
    >
      <FadeIn>
        <div className="relative grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(11rem,0.36fr)] md:gap-10 lg:gap-14">
          <div>
            <div className="relative inline-block">
              <h2
                id="about-heading"
                className="font-serif text-[1.85rem] tracking-tight text-ink sm:text-3xl md:text-[2.15rem]"
              >
                A little about me.
              </h2>
              <PencilUnderline
                variant="single"
                className="mt-1 h-2.5 w-full text-accent"
              />
            </div>

            <div className="mt-5 max-w-[38rem] space-y-4 font-sans text-[0.98rem] leading-[1.7] text-ink-soft sm:mt-6 sm:text-base sm:leading-[1.72]">
              {site.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="max-w-[68ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Desktop margin notes */}
          <aside className="relative hidden md:block" aria-label="Side notes">
            <div className="pt-2 lg:pt-6">
            {/* <p className="font-hand text-xl leading-snug text-graphite rotate-[4deg]">
              Hobbies
</p>
<PencilUnderline
              animate
              variant="single"
              className="mb-1 -mt-2 h-3 w-44 text-accent rotate-[4deg] sm:w-20 "
            />
              <p className="font-hand text-xl leading-snug text-graphite rotate-[4deg]">
                {site.about.marginNote}
              </p> */}

              {site.curiosities?.length ? (
                <div className="mt-8 max-w-[13.5rem] rotate-[-1.5deg]">
                  <p className="font-hand text-[1.05rem] leading-tight text-accent">
                    currently curious about…
                  </p>
                  <ul className="mt-2.5 space-y-2.5">
                    {site.curiosities.map((item, i) => (
                      <li
                        key={item}
                        className="font-hand text-[1.05rem] leading-snug text-graphite"
                        style={{
                          transform: `rotate(${i % 2 === 0 ? -1.5 : 1.8}deg)`,
                        }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>
        </div>

        {/* Mobile notes */}
        <div className="mt-8 flex items-start gap-4 md:hidden">
          <div>
            {/* <p className="font-hand text-lg text-graphite rotate-[-1deg]">
              {site.about.marginNote}
            </p> */}
            {site.curiosities?.length ? (
              <div className="mt-4">
                <p className="font-hand text-base text-accent">
                  currently curious about…
                </p>
                <ul className="mt-1.5 space-y-1">
                  {site.curiosities.map((item) => (
                    <li
                      key={item}
                      className="font-hand text-[1.05rem] leading-snug text-graphite"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </FadeIn>
    </Container>
  );
}
