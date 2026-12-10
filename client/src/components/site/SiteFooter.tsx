import { Link } from "wouter";
import { CONTACT, parcels, quote } from "@/data/site";
import Emblem from "./Emblem";

export default function SiteFooter() {
  const villages = [...new Set(parcels.map((p) => p.village).filter(Boolean))];
  return (
    <footer className="mt-24 border-t border-line-2 bg-ink-2">
      <div className="meander meander-gold opacity-50" />
      <div className="container grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Emblem className="mb-5 h-16 w-16" />
          <p className="display-md text-ivory">
            Land held by one family,
            <br />
            sold to you directly.
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Thirty-two parcels in Laconia — farms, olive ground, building plots
            and beach frontage — with their cadastral identity, boundaries and
            paperwork published for anyone to check.
          </p>
        </div>

        <div>
          <p className="stamp stamp-gold mb-4">The Land</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/land" className="hover:text-ivory">
                All {parcels.length} parcels
              </Link>
            </li>
            {villages.map((v) => (
              <li key={v}>
                <Link
                  href={`/land?village=${encodeURIComponent(v === "Molaoi" ? "Molai" : v)}`}
                  className="hover:text-ivory"
                >
                  {v}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/region" className="hover:text-ivory">
                The region
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="stamp stamp-gold mb-4">Before you buy</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link href="/buying-direct" className="hover:text-ivory">
                Buying direct
              </Link>
            </li>
            <li>
              <Link href="/guides" className="hover:text-ivory">
                Guides
              </Link>
            </li>
            <li>
              <Link href="/family" className="hover:text-ivory">
                The family
              </Link>
            </li>
            <li>
              <Link href="/referral" className="hover:text-ivory">
                Referral bonus
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-ivory">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="stamp stamp-gold mb-4">Talk to us</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <a className="hover:text-ivory" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a className="hover:text-ivory" href={`tel:${CONTACT.phoneHref}`}>
                {CONTACT.phone}
              </a>
            </li>
            <li>{CONTACT.region}</li>
          </ul>
        </div>
      </div>

      <div className="container flex flex-col items-start justify-between gap-4 border-t border-line py-8 md:flex-row md:items-center">
        <p className="font-display text-xl italic text-parchment/80">
          “{quote.text}”
        </p>
        <p className="stamp whitespace-nowrap">
          {quote.author} · {quote.role}
        </p>
      </div>
      <div className="container pb-10">
        <p className="stamp text-muted-2">
          © {new Date().getFullYear()} Spartan Lands · Kostakos family, Molaoi ·
          parcel identity and areas from the Hellenic Cadastre; boundaries from
          the family's own KMZ survey files
        </p>
      </div>
    </footer>
  );
}
