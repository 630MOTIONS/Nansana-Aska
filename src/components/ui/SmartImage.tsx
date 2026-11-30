"use client";

import Image from "next/image";
import type { ImageProps } from "next/image";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

// next/image asks for several widths (its "srcset"). The API answers each with
// the smallest stored copy that is at least that wide.
function apiLoader({ src, width }: { src: string; width: number }) {
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}

// One image component for everything stored in the API. Local files (crest, team
// photos) still use Next.js's own optimiser.
export default function SmartImage({ alt, ...props }: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";

  if (API_URL && src.startsWith(`${API_URL}/`)) {
    return <Image {...props} alt={alt} loader={apiLoader} />;
  }
  // Any other web address cannot be optimised by this site.
  if (/^https?:\/\//.test(src)) return <Image {...props} alt={alt} unoptimized />;
  return <Image {...props} alt={alt} />;
}
