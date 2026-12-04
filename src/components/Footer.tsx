import { siteContent } from "@/src/content/site";

/**
 * Darker navy footer bar with copyright notice and established mark.
 */
export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-navy-dark text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-center sm:flex-row sm:text-left lg:px-8">
        <p className="text-sm text-ivory/80">
          {siteContent.footer.copyright}
        </p>

        <p className="font-display text-xs font-medium tracking-[0.24em] text-gold uppercase">
          {siteContent.footer.established}
        </p>
      </div>
    </footer>
  );
}

