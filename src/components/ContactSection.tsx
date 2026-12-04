import { ContactForm } from "@/src/components/ContactForm";
import { WhatsAppIcon } from "@/src/components/Icons";
import { siteContent } from "@/src/content/site";
import { buildWhatsAppUrl } from "@/src/lib/whatsapp";

/**
 * Contact section on deep navy pairing direct WhatsApp and email outreach
 * on the left with an elevated white enquiry card on the right.
 */
export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl(
    siteContent.contact.whatsappCta.whatsappMessage,
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-navy py-20 text-white sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left column: direct channels */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3.5">
            <span
              className="inline-block h-px w-8 shrink-0 bg-gold"
              aria-hidden="true"
            />
            <p className="font-display text-xs font-medium tracking-[0.22em] text-gold uppercase">
              {siteContent.contact.eyebrow}
            </p>
          </div>

          <h2
            id="contact-heading"
            className="mt-4 font-heading text-3xl leading-tight font-normal text-white sm:text-4xl"
          >
            {siteContent.contact.heading}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-ivory/85">
            {siteContent.contact.description}
          </p>

          <div className="mt-8 flex flex-col items-start gap-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold tracking-wide text-navy transition-colors duration-200 hover:bg-gold-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{siteContent.contact.whatsappCta.label}</span>
            </a>

            <div className="border-t border-gold/20 pt-5">
              <p className="font-display text-[11px] tracking-[0.2em] text-gold uppercase">
                {siteContent.contact.emailLabel}
              </p>
              <a
                href={`mailto:${siteContent.brand.email}`}
                className="mt-1.5 inline-block text-base font-medium text-ivory underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold"
              >
                {siteContent.brand.email}
              </a>
            </div>
          </div>
        </div>

        {/* Right column: white form card */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

