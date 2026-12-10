import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { CONTACT, asset } from "@/data/site";
import Emblem from "./Emblem";

const NAV = [
  { href: "/land", label: "The Land" },
  { href: "/region", label: "The Region" },
  { href: "/buying-direct", label: "Buying Direct" },
  { href: "/family", label: "The Family" },
  { href: "/guides", label: "Guides" },
  { href: "/referral", label: "Referral Bonus" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [path] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`border-b border-line bg-ink/95 backdrop-blur-sm transition-all ${
          scrolled ? "py-0" : ""
        }`}
      >
        {/* the old site's top strip, kept and quietened */}
        <div className="hidden border-b border-line/70 md:block">
          <div className="container flex items-center justify-between py-2">
            <p className="stamp">
              32 parcels · Laconia · sold direct by the family since 1949
            </p>
            <div className="flex items-center gap-6">
              <a className="stamp hover:text-gold" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
              <span className="text-line-2">|</span>
              <a className="stamp hover:text-gold" href={`tel:${CONTACT.phoneHref}`}>
                {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="container flex items-center justify-between gap-6 py-3">
          <Link href="/" className="flex items-center gap-3">
            <img
              src={asset("logo")}
              alt=""
              className="h-11 w-11 rounded-full ring-1 ring-ochre/40"
            />
            <span className="leading-none">
              <span className="block font-display text-[1.45rem] tracking-[0.02em] text-ivory">
                Spartan Lands
              </span>
              <span className="stamp stamp-gold mt-0.5 block text-[0.6rem]">
                Laconia · Greece
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`stamp text-[0.68rem] transition-colors hover:text-gold ${
                  path.startsWith(n.href) ? "text-ochre" : "text-muted"
                }`}
              >
                {n.label}
              </Link>
            ))}
            <Link href="/contact" className="btn">
              Enquire
            </Link>
          </nav>

          <button
            className="text-ivory lg:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className="meander opacity-40" />
      </div>

      {open && (
        <div className="border-b border-line-2 bg-ink-2 lg:hidden">
          <nav className="container flex flex-col py-2">
            {[...NAV, { href: "/contact", label: "Contact" }].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="border-b border-line/60 py-3 font-display text-2xl text-ivory last:border-0"
              >
                {n.label}
              </Link>
            ))}
            <a
              className="stamp mt-3 pb-4 text-ochre"
              href={`mailto:${CONTACT.email}`}
            >
              {CONTACT.email}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
