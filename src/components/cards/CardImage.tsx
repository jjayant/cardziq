"use client";

/* eslint-disable @next/next/no-img-element */
export default function CardImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className || "w-full h-full object-contain"}
      loading="lazy"
      onError={(e) => {
        const el = e.target as HTMLImageElement;
        el.style.display = "none";
      }}
    />
  );
}
