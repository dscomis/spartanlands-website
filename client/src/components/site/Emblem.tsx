import { asset } from "@/data/site";

/**
 * The family's mark: the red-figure painting on the Spartan Lands vase — a
 * warrior with a griffin on his shield, terracotta on black. Treated as a
 * museum object: round, ringed, lit slightly from within.
 */
export default function Emblem({
  className = "h-20 w-20",
  ring = true,
}: {
  className?: string;
  ring?: boolean;
}) {
  const src = asset("logo");
  if (!src) return null;
  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full ${
        ring ? "ring-1 ring-ochre/40" : ""
      } ${className}`}
      style={{
        background:
          "radial-gradient(circle at 32% 28%, #2a1a12 0%, #0b0c0e 62%, #050506 100%)",
        boxShadow:
          "0 0 0 1px rgba(201,162,39,0.16), inset 0 0 26px rgba(193,80,46,0.22)",
      }}
    >
      <img
        src={src}
        alt="The Spartan Lands mark: a red-figure warrior with a griffin shield"
        className="h-[78%] w-[78%] rounded-full object-contain"
      />
    </span>
  );
}