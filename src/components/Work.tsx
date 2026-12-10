import Image from "next/image";
import { site, type Project } from "@/content/site";
import { Container } from "@/components/Container";
import { FadeIn } from "@/components/FadeIn";
import { PrintCard } from "@/components/PrintCard";
import { PencilUnderline } from "@/components/doodles/PencilUnderline";

function FeaturedProject({ project }: { project: Project }) {
  const content = (
    <div
      className={`grid gap-4 ${project.thumbnail ? "md:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] md:items-start md:gap-8" : ""}`}
    >
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-serif text-xl text-ink sm:text-[1.4rem]">
            {project.name}
          </h3>
          <time
            className="font-sans text-sm text-graphite-light"
            dateTime={project.year.replace(/–.*/, "")}
          >
            {project.year}
          </time>
          {project.note ? (
            <span className="font-hand text-base text-accent rotate-[-2deg]">
              {project.note}
            </span>
          ) : null}
        </div>
        <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">
          {project.description}
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
          {project.technologies?.length ? (
            <p className="font-sans text-xs tracking-wide text-graphite-light">
              {project.technologies.join(" · ")}
            </p>
          ) : null}
          {project.href ? (
            <span className="link-underline font-sans text-xs tracking-wide text-ink-soft">
              {project.hrefLabel ?? "Learn more"}
            </span>
          ) : null}
        </div>
      </div>

      {project.thumbnail ? (
        <div className="photo-print relative aspect-[4/3] max-w-xs rotate-[1deg] md:max-w-none md:justify-self-end">
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt ?? project.name}
              fill
              sizes="(max-width: 768px) 280px, 320px"
              className="object-cover"
            />
          </div>
        </div>
      ) : null}
    </div>
  );

  return (
    <article className="group relative py-5 first:pt-1 last:pb-1 sm:py-6">
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`hover-ring block w-fit max-w-full ${project.thumbnail ? "" : "max-w-[54ch]"}`}
        >
          {content}
        </a>
      ) : (
        content
      )}
    </article>
  );
}

function CompactEntry({ project }: { project: Project }) {
  const content = (
    <div className="grid gap-1 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-6">
      <time
        className="font-sans text-sm text-graphite-light sm:pt-0.5"
        dateTime={project.year.replace(/–.*/, "")}
      >
        {project.year}
      </time>
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h3 className="font-serif text-lg text-ink">{project.name}</h3>
          {project.href ? (
            <span className="link-underline font-sans text-xs text-ink-soft">
              {project.hrefLabel ?? "Learn more"}
            </span>
          ) : null}
        </div>
        <p className="mt-1 max-w-[58ch] font-sans text-sm leading-relaxed text-ink-soft">
          {project.description}
        </p>
        {project.technologies?.length ? (
          <p className="mt-1.5 font-sans text-xs tracking-wide text-graphite-light">
            {project.technologies.join(" · ")}
          </p>
        ) : null}
      </div>
    </div>
  );

  return (
    <li className="border-t border-line py-3.5 last:border-b sm:py-4">
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hover-ring block w-fit max-w-full"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </li>
  );
}

export function Work() {
  const featured = site.work.projects.filter((p) => p.featured);
  const rest = site.work.projects.filter((p) => !p.featured);
  const prints = site.work.prints ?? [];

  const layouts = [
    {
      tilt: "rotate-[-3deg]",
      width: "w-[10.5rem] sm:w-[11.5rem]",
      align: "self-start",
    },
    {
      tilt: "rotate-[2.5deg]",
      width: "w-[11rem] sm:w-[12rem]",
      align: "self-end",
    },
    {
      tilt: "rotate-[-4deg]",
      width: "w-[8.5rem] sm:w-[9.25rem]",
      align: "self-start ml-2",
    },
    {
      tilt: "rotate-[5deg]",
      width: "w-[8.5rem] sm:w-[9.25rem]",
      align: "self-end mr-1",
    },
  ];

  return (
    <Container
      as="section"
      id="work"
      className="relative py-10 sm:py-12 md:py-14"
      aria-labelledby="work-heading"
    >
      <FadeIn>
        <div
          className={
            prints.length
              ? "grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(13rem,0.4fr)] md:items-start md:gap-12"
              : undefined
          }
        >
          <div className="min-w-0">
            <h2
              id="work-heading"
              className="font-serif text-[1.85rem] tracking-tight text-ink sm:text-3xl md:text-[2.15rem]"
            >
              {site.work.heading}
            </h2>
            <p className="mt-3 max-w-[48ch] font-sans text-base leading-relaxed text-ink-soft">
              {site.work.intro}
            </p>

            {featured.length ? (
              <div className="mt-6 max-w-3xl">
                <p className="mb-1 font-hand text-lg text-graphite rotate-[-2deg] sm:text-xl">
                  {site.work.featuredIntro}
                  <PencilUnderline
                    variant="single"
                    className="mb-4 h-2.5 w-36 text-pencil"
                  />
                </p>
                <div className="divide-y divide-line border-b border-line">
                  {featured.map((project) => (
                    <FeaturedProject key={project.name} project={project} />
                  ))}
                </div>
              </div>
            ) : null}

            {rest.length ? (
              <div className="mt-9 max-w-3xl">
                <p className="mb-3 font-hand text-base text-graphite">
                  and a few more…
                </p>
                <ul>
                  {rest.map((project) => (
                    <CompactEntry key={project.name} project={project} />
                  ))}
                </ul>
              </div>
            ) : null}

            {site.quote ? (
              <blockquote className="mt-10 max-w-md border-t border-line pt-6">
                <p className="font-serif text-xl italic leading-snug text-ink-soft sm:text-2xl">
                  “{site.quote.text}”
                </p>
                <p
                  className="mt-2 font-hand text-lg text-graphite rotate-[-2deg]"
                  aria-hidden="true"
                >
                  a note to self
                </p>
              </blockquote>
            ) : null}
          </div>

          {prints.length ? (
            <aside
              className="mx-auto flex w-full max-w-[15.5rem] flex-col gap-3 md:sticky md:top-10 md:mx-0 md:mt-1 md:max-w-[14.5rem]"
              aria-label="Project snapshots"
            >
              {site.work.marginNote ? (
                <p
                  className="mb-1 self-center text-center font-hand text-[1.15rem] leading-tight text-accent rotate-[-3deg] sm:text-xl"
                  aria-hidden="true"
                >
                  {site.work.marginNote}
                  <PencilUnderline
                    variant="wobbly"
                    className="mx-auto mt-0.5 h-3 w-[11rem] text-accent sm:w-[12.5rem]"
                  />
                </p>
              ) : null}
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
