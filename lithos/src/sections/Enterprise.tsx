import { enterprise } from "../lib/content";
import { Reveal, ArrowChip } from "../lib/ui";

/* The closing call. Pages can set their own heading and line (the
   alternative pages do); the home page keeps the defaults. */
export default function Enterprise({
  title = "Built for the enterprise",
  body = enterprise.body,
  primary = enterprise.primary,
  secondary = enterprise.secondary,
  primaryHref,
  secondaryHref,
  primaryOpen,
}: {
  title?: string;
  body?: string;
  /* a page's own button words; the home page keeps the defaults */
  primary?: string;
  secondary?: string;
  /* given: the button is a link (ad pages send people to sign-up) */
  primaryHref?: string;
  secondaryHref?: string;
  /* given: the primary button opens this page's popup (the kit's
     data-tm-open) instead of leaving the page */
  primaryOpen?: string;
} = {}) {
  const P = primaryHref && !primaryOpen ? "a" : "button";
  const S = secondaryHref ? "a" : "button";
  return (
    <section className="relative z-[1] w-full overflow-hidden border-t border-border">
      <Reveal>
        <div className="relative mx-auto flex w-full max-w-[820px] flex-col items-center px-6 py-28 text-center md:py-40">
          <h2 className="text-foreground">{title}</h2>
          <p className="mt-6 max-w-[520px] text-b1 leading-relaxed text-muted-foreground">
            {body}
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <P
              href={primaryOpen ? undefined : primaryHref}
              data-tm-open={primaryOpen}
              data-cursor="Talk to sales"
              className="btn btn-lg btn-primary btn-arrow btn-arrow-plain"
            >
              {primary}
              <ArrowChip />
            </P>
            <S
              href={secondaryHref}
              data-cursor="Book a slot"
              className="btn btn-lg btn-secondary"
            >
              {secondary}
            </S>
          </div>

        </div>
      </Reveal>
    </section>
  );
}
