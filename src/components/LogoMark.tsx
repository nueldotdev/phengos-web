import Image from "next/image";
import { siteContent } from "@/src/content/site";

interface LogoMarkProps {
  /** Pixel dimensions for width and height (always rendered as a 1:1 circle). */
  size: number;
  /** Responsive CSS size classes; must match the aspect ratio to prevent layout shift. */
  className?: string;
  /** Tailwind `sizes` hint for Next.js responsive image loading. */
  sizes: string;
  /** Prioritise preloading when rendered above the fold. */
  priority?: boolean;
}

/**
 * Renders the circular Phengos Consulting crest inside a `rounded-full overflow-hidden`
 * container using `object-cover` so the circular emblem frames cleanly on any surface.
 */
export function LogoMark({
  size,
  className = "",
  sizes,
  priority = false,
}: LogoMarkProps) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-white ${className}`}
    >
      <Image
        src={siteContent.brand.logoSrc}
        alt={siteContent.brand.logoAlt}
        width={size}
        height={size}
        sizes={sizes}
        priority={priority}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

