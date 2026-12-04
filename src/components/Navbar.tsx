"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "@/src/components/LogoMark";
import { siteContent } from "@/src/content/site";

/**
 * Sticky top navigation bar with logo, wordmark, centred anchor links,
 * primary consultation CTA, and an accessible collapsible mobile drawer.
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close the mobile drawer on Escape for clean keyboard navigation
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Left: 56px circular crest + Cinzel wordmark */}
        <a
          href="#"
          onClick={closeMenu}
          className="group flex items-center gap-3.5 rounded-sm focus-visible:outline-2 focus-visible:outline-gold"
          aria-label={`${siteContent.brand.name} — Back to top`}
        >
          <LogoMark
            size={56}
            sizes="56px"
            className="h-14 w-14 border border-navy/10"
            priority
          />
          <span className="font-display text-lg font-semibold tracking-[0.22em] text-navy transition-colors duration-200 group-hover:text-muted sm:text-xl">
            {siteContent.brand.wordmark}
          </span>
        </a>

        {/* Middle: Desktop anchor links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {siteContent.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-muted transition-colors duration-200 hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Desktop CTA */}
        <div className="hidden md:block">
          <a
            href={siteContent.nav.cta.href}
            className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-navy-dark"
          >
            {siteContent.nav.cta.label}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-navy/15 text-navy transition-colors hover:bg-ivory md:hidden"
        >
          {mobileMenuOpen ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Collapsible mobile menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-navy/10 bg-white px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {siteContent.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="py-1 text-base font-medium text-navy transition-colors hover:text-muted"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteContent.nav.cta.href}
              onClick={closeMenu}
              className="mt-2 inline-flex w-full items-center justify-center rounded-sm bg-navy px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-dark"
            >
              {siteContent.nav.cta.label}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

