import { Cinzel, Figtree, Newsreader } from "next/font/google";

/**
 * Typography configuration — single source of truth.
 *
 * To swap any font across the entire site, replace the Google Font import and
 * configuration below while keeping its `variable` name unchanged.
 *
 * - `displayFont` (Cinzel): wordmark and small uppercase section labels
 * - `headingFont` (Newsreader): editorial display and section headings
 * - `bodyFont` (Figtree): body copy, navigation, and form controls
 */
export const displayFont = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

export const headingFont = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const bodyFont = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-figtree",
  display: "swap",
});

/** Combined CSS variable class string applied to `<html>` in `app/layout.tsx`. */
export const fontVariables = `${displayFont.variable} ${headingFont.variable} ${bodyFont.variable}`;

