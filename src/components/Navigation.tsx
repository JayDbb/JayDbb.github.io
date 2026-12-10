import { site } from "@/content/site";
import { Container } from "@/components/Container";

export function Navigation() {
  return (
    <Container as="header" className="relative z-20 pt-5 sm:pt-7">
      <nav
        className="animate-fade-up flex items-baseline justify-between gap-4"
        aria-label="Primary"
      >
        <a
          href="#top"
          className="hover-ring font-serif text-lg tracking-tight text-ink transition-opacity hover:opacity-70 sm:text-xl"
        >
          {site.name}
        </a>
        <ul className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 sm:gap-x-6">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="hover-ring link-underline font-sans text-[0.8rem] tracking-wide text-ink-soft sm:text-sm"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
