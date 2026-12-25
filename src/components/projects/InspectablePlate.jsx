"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import ImageLightbox from "./ImageLightbox";

export default function InspectablePlate({
  src,
  alt,
  title,
  tintClass = "bg-subtle",
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={`rounded-2xl ${tintClass} p-4 sm:p-6 lg:p-8`}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Enlarge ${title} screenshot`}
          className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-lg border border-ink/10 bg-surface shadow-plate focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 1180px"
            className="object-contain bg-surface transition-transform duration-300 ease-out group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:transform-none"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-surface/95 px-3 text-xs font-medium text-ink shadow-plate ring-1 ring-ink/10 transition-opacity duration-150 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
            <Maximize2 aria-hidden="true" className="h-3.5 w-3.5 text-ink-muted" />
            <span>Full size</span>
          </span>
        </button>
      </div>

      {open && (
        <ImageLightbox
          items={[{ src, alt, title }]}
          index={0}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
