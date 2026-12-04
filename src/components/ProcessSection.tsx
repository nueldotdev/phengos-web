import { siteContent } from "@/src/content/site";

/**
 * Three-step engagement process on crisp white with large gold display numerals.
 */
export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3.5">
            <span
              className="inline-block h-px w-8 shrink-0 bg-gold"
              aria-hidden="true"
            />
            <p className="font-display text-xs font-semibold tracking-[0.22em] text-muted uppercase">
              {siteContent.process.eyebrow}
            </p>
          </div>

          <h2
            id="process-heading"
            className="mt-4 font-heading text-3xl leading-tight font-normal text-navy sm:text-4xl"
          >
            {siteContent.process.heading}
          </h2>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
          {siteContent.process.steps.map((step) => (
            <li
              key={step.number}
              className="border-t border-navy/15 pt-8"
            >
              <span
                aria-hidden="true"
                className="block font-heading text-5xl leading-none font-normal text-gold sm:text-6xl"
              >
                {step.number}
              </span>

              <h3 className="mt-5 font-heading text-2xl font-medium text-navy">
                <span className="sr-only">Step {step.number}: </span>
                {step.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

