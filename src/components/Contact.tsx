import { site } from "@/content/site";
import { Container } from "@/components/Container";
import { FadeIn } from "@/components/FadeIn";
import { JamaicaOutline } from "@/components/doodles/JamaicaOutline";
import { PencilUnderline } from "@/components/doodles/PencilUnderline";

export function Contact() {
  return (
    <Container
      as="section"
      id="contact"
      className="relative pb-8 pt-10 sm:pb-10 sm:pt-12 md:pt-14"
      aria-labelledby="contact-heading"
    >
      <FadeIn>
        <div className="relative max-w-2xl">
          <h2
            id="contact-heading"
            className="font-serif text-[1.85rem] tracking-tight text-ink sm:text-3xl md:text-[2.35rem]"
          >
            {site.contact.heading}
          </h2>
          <p className="mt-4 max-w-[48ch] font-sans text-base leading-relaxed text-ink-soft">
            {site.contact.blurb}
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 sm:mt-7">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={
                    social.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel={
                    social.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="hover-ring group relative font-sans text-sm tracking-wide text-ink sm:text-base"
                >
                  <span className="link-underline">{social.label}</span>
                  <PencilUnderline
                    className="absolute -bottom-1 left-0 h-2.5 w-full text-accent opacity-0 transition-opacity group-hover:opacity-90"
                    variant="single"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-end justify-between gap-6 border-t border-line pt-6 sm:mt-12">
            <div>
              <p className="font-hand text-2xl text-graphite rotate-[-2deg]">
                {site.contact.signOff}
              </p>
              <p className="mt-1 font-serif text-lg text-ink">
                {site.shortName}
              </p>
              <p className="mt-5 font-sans text-xs text-graphite-light">
                © 2026 {site.name} · {site.location}
              </p>
            </div>

            <div className="mb-1 text-right" aria-hidden="true">
              <p className="mt-1 font-hand text-sm text-graphite rotate-[2deg]">
                from JA
              </p>
            </div>
          </div>
        </div>
      </FadeIn>
    </Container>
  );
}
