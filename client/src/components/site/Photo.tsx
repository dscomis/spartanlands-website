import { asset } from "@/data/site";

/**
 * One recovered photograph, warmed and veiled so pictures of very different
 * ages and cameras read as one continuous set.
 */
export default function Photo({
  name,
  alt,
  className = "",
  imgClassName = "",
  veil = true,
  position = "center",
  sizes,
  priority = false,
}: {
  name: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  veil?: boolean;
  position?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const src = asset(name);
  if (!src) return null;
  // Absolutes must win over the default `relative`: with both classes present
  // the stylesheet order decides, which pushed following sections down.
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className);
  return (
    <div
      className={`${positioned ? "" : "relative"} overflow-hidden bg-ink-2 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        sizes={sizes}
        style={{ objectPosition: position }}
        className={`h-full w-full object-cover photo-warm ${imgClassName}`}
      />
      {veil && <div className="absolute inset-0 photo-veil" />}
    </div>
  );
}
