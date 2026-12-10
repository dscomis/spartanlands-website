import type { ReactNode } from "react";
import Reveal from "./Reveal";

export function SectionHead({
  stamp,
  title,
  lede,
  align = "left",
  gold = false,
}: {
  stamp: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  gold?: boolean;
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}>
      <p className={`stamp ${gold ? "stamp-gold" : ""}`}>{stamp}</p>
      <h2 className="display-lg mt-4 text-ivory">{title}</h2>
      {lede && <p className="lede mt-5">{lede}</p>}
      <div
        className={`meander mt-7 w-40 ${gold ? "meander-gold" : ""} ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </Reveal>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

/**
 * A record strip: label on the left, value on the right, in the manner of a
 * survey sheet.
 */
export function Spec({
  label,
  value,
  wide = false,
}: {
  label: string;
  value: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "spec-row flex-col items-start" : "spec-row"}>
      <dt>{label}</dt>
      <dd className={wide ? "text-left" : ""}>{value}</dd>
    </div>
  );
}