import { ServiceIcon } from "@/src/components/Icons";
import { siteContent } from "@/src/content/site";

/**
 * Services section on warm ivory featuring four discipline cards with a 3px gold top accent.
 */
export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-ivory py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3.5">
            <span
              className="inline-block h-px w-8 shrink-0 bg-gold"
              aria-hidden="true"
            />
            <p className="font-display text-xs font-semibold tracking-[0.22em] text-muted uppercase">
              {siteContent.services.eyebrow}
            </p>
          </div>

          <h2
            id="services-heading"
            className="mt-4 font-heading text-3xl leading-tight font-normal text-navy sm:text-4xl"
          >
            {siteContent.services.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteContent.services.items.map((service) => (
            <article
              key={service.id}
              className="flex flex-col border border-navy/10 border-t-[3px] border-t-gold bg-white p-7 transition-colors duration-200 hover:border-navy/25"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-ivory">
                <ServiceIcon name={service.icon} className="h-5 w-5 text-navy" />
              </div>

              <h3 className="mt-6 font-heading text-xl font-medium text-navy">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

