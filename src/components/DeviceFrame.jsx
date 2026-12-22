import Image from "next/image";

export default function DeviceFrame({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 639px) 180px, (max-width: 1023px) 144px, 172px",
}) {
  return (
    <div
      className={`rounded-[22px] bg-[#1A1D21] p-[5px] ring-1 ring-ink/15 shadow-device ${className}`}
    >
      <div className="relative overflow-hidden rounded-[17px] bg-surface aspect-[383/850]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1.5 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-ink/20"
        />
        <Image
          src={src}
          alt={alt}
          width={383}
          height={850}
          priority={priority}
          sizes={sizes}
          className="h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}
