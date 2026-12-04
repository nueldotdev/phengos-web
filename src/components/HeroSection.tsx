import { WhatsAppIcon } from "@/src/components/Icons";
import { LogoMark } from "@/src/components/LogoMark";
import { siteContent } from "@/src/content/site";
import { buildWhatsAppUrl } from "@/src/lib/whatsapp";

/**
 * Hero section on deep navy featuring the editorial headline, concise promise,
 * WhatsApp & services actions, and the framed circular crest on the right.
 */
export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    siteContent.hero.primaryCta.whatsappMessage,
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-navy text-white"
    >
      {/* Subtle architectural hairline detail along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gold/25"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 sm:py-24 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-28">
        {/* Copy column */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3.5">
            <span
              className="inline-block h-px w-8 shrink-0 bg-gold"
              aria-hidden="true"
            />
            <p className="font-display text-xs font-medium tracking-[0.22em] text-gold uppercase sm:text-[13px]">
              {siteContent.hero.eyebrow}
            </p>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 font-heading text-4xl leading-[1.1] font-normal tracking-[-0.01em] text-white sm:text-5xl lg:text-[3.5rem]"
          >
            {siteContent.hero.heading}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {siteContent.hero.description}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold tracking-wide text-navy transition-colors duration-200 hover:bg-gold-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{siteContent.hero.primaryCta.label}</span>
            </a>

            <a
              href={siteContent.hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-sm border border-gold/80 px-6 py-3.5 text-sm font-medium tracking-wide text-gold transition-colors duration-200 hover:bg-gold/10"
            >
              {siteContent.hero.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Crest emblem column */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative rounded-full border border-gold/25 p-3.5 sm:p-4">
            <div className="rounded-full border-2 border-gold shadow-2xl shadow-navy-dark/70">
              <LogoMark
                size={340}
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 288px, 340px"
                className="h-60 w-60 sm:h-72 sm:w-72 lg:h-[340px] lg:w-[340px]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

