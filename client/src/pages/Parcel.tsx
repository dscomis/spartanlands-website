import { Link, useParams } from "wouter";
import { ArrowUpRight, Download, Info, Mail, MapPin } from "lucide-react";
import Layout from "@/components/site/Layout";
import ParcelCard from "@/components/site/ParcelCard";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import NotFound from "./NotFound";
import {
  CONTACT,
  asset,
  formatAcres,
  formatSize,
  formatStremmata,
  parcelBySlug,
  parcels,
  useLabel,
} from "@/data/site";

export default function Parcel() {
  const { slug } = useParams<{ slug: string }>();
  const parcel = parcelBySlug(slug ?? "");
  if (!parcel) return <NotFound />;

  const plate = asset(`plate/${parcel.slug}`);
  const downloads = (parcel.downloads ?? []).filter((d) => asset(d.key));
  const sameArea = parcels
    .filter((p) => p.slug !== parcel.slug && p.areaGroup === parcel.areaGroup)
    .slice(0, 3);
  const neighbours = sameArea.length
    ? sameArea
    : parcels.filter((p) => p.slug !== parcel.slug).slice(0, 3);

  const enquiry = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Enquiry: ${parcel.name} (ΚΑΕΚ ${parcel.kaek})`,
  )}&body=${encodeURIComponent(
    `Hello,\n\nI would like to know more about ${parcel.name} — ΚΑΕΚ ${parcel.kaek}, ${parcel.village}, Laconia.\n\n`,
  )}`;

  return (
    <Layout
      title={`${parcel.name} — ${parcel.village}, Laconia · Spartan Lands`}
      description={`${parcel.name}: ${formatSize(parcel)} at ${parcel.village}, Laconia. ΚΑΕΚ ${parcel.kaek}, ${parcel.useEn}, cadastral boundary and survey documents.`}
    >
      <section className="border-b border-line-2 bg-ink-2 pt-12 pb-10">
        <div className="container">
          <nav className="stamp flex flex-wrap items-center gap-2 text-muted-2">
            <Link href="/land" className="hover:text-gold">
              The Land
            </Link>
            <span>/</span>
            <span className="text-muted">{parcel.village}</span>
            <span>/</span>
            <span className="text-ochre">{parcel.name}</span>
          </nav>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
            <div>
              <h1 className="display-xl text-ivory">{parcel.name}</h1>
              <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-muted">
                <MapPin size={15} className="text-terracotta" />
                {parcel.village}, Laconia, Greece
                {parcel.waterfront && (
                  <span className="tag border-gold/40 text-gold/90">
                    {parcel.waterfront}
                  </span>
                )}
                <span className="tag border-ochre/40 text-ochre/90">
                  {parcel.useEn || "Land"}
                </span>
                {!parcel.verified && (
                  <span className="tag border-terracotta/60 text-terracotta">
                    ΚΑΕΚ to be checked
                  </span>
                )}
              </p>
              {parcel.alias && (
                <p className="stamp mt-3 text-muted-2">{parcel.alias}</p>
              )}
            </div>
            <div className="text-right">
              <p className="stamp">ΚΑΕΚ property ID</p>
              <p className="mt-1 font-mono text-2xl text-gold">
                {parcel.kaek || "—"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section className="!py-14">
        <div className="grid gap-12 lg:grid-cols-[1.55fr_1fr]">
          <div>
            <Reveal>
              {plate ? (
                <figure className="plate">
                  <img
                    src={plate}
                    alt={`Survey plate: ${parcel.name}, boundary drawn over satellite imagery`}
                    className="w-full"
                  />
                  <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
                    <span className="stamp">
                      Cadastral polygon · Hellenic Cadastre
                    </span>
                    <span className="stamp text-ochre/80">
                      {parcel.officialM2
                        ? `${parcel.officialM2.toLocaleString("en-US")} m² official`
                        : "area not on record"}
                    </span>
                  </figcaption>
                </figure>
              ) : (
                <Photo
                  name={parcel.contextPhoto ?? "2024_08_Peloponnese"}
                  alt={`${parcel.village} in Laconia`}
                  className="aspect-16/10"
                  veil={false}
                />
              )}
            </Reveal>

            {parcel.note && (
              <Reveal>
                <div className="mt-6 flex gap-4 border border-ochre/30 bg-ochre/5 p-5">
                  <Info size={18} className="mt-0.5 shrink-0 text-ochre" />
                  <p className="text-sm leading-relaxed text-parchment/90">
                    {parcel.note}
                  </p>
                </div>
              </Reveal>
            )}

            <Reveal>
              <div className="mt-12">
                <h2 className="display-md text-ivory">The land itself</h2>
                <div className="meander mt-4 w-32" />
                <div className="prose-classic mt-6 max-w-2xl">
                  <p>
                    {parcel.name} is {formatSize(parcel)} of{" "}
                    {(parcel.useEn || "land").toLowerCase()} at {parcel.village},
                    in the Laconia prefecture of the Peloponnese
                    {parcel.officialM2
                      ? ", measured by the Hellenic Cadastre's own polygon"
                      : ""}
                    .
                  </p>
                  <p>
                    {parcel.village === "Elea"
                      ? "Elea is the family's seaside village: a harbour, a long sandy beach and about 350 residents, with the church of St. Nikolaos above the water and olives and oranges behind the shore."
                      : parcel.village === "Pakia"
                        ? "Pakia is a small village in the olive belt south of Molaoi, a short drive from the coast."
                        : "Molaoi is the market town of the area — Byzantine chapels, the Vigla citadel above the plain, and the Larnaca gorge with its old watermills just to the north."}{" "}
                    Parcels here are typically planted with olives, with red-orange
                    soil that suits vines and vegetables, and water from the
                    village supply or a borehole.
                  </p>
                  <p>
                    You are welcome to walk it before you decide anything. Take
                    the boundary below, open it in Google Earth or your phone's
                    maps, and drive to the corner of the field — the outline will
                    be drawn for you as you stand on the ground.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-8">
            <Reveal>
              <div className="plate bg-ink-2 p-7">
                <p className="stamp stamp-gold">Parcel record</p>
                <dl className="mt-5">
                  <div className="spec-row">
                    <dt>Property ID</dt>
                    <dd className="font-mono">{parcel.kaek || "—"}</dd>
                  </div>
                  <div className="spec-row">
                    <dt>Land use</dt>
                    <dd>{useLabel(parcel)}</dd>
                  </div>
                  <div className="spec-row">
                    <dt>Official area</dt>
                    <dd>{formatSize(parcel)}</dd>
                  </div>
                  <div className="spec-row">
                    <dt>Acres</dt>
                    <dd>{formatAcres(parcel.officialM2)}</dd>
                  </div>
                  <div className="spec-row">
                    <dt>Stremmata</dt>
                    <dd>{formatStremmata(parcel.officialM2)}</dd>
                  </div>
                  {parcel.surveySheetM2 && (
                    <div className="spec-row">
                      <dt>Survey sheet</dt>
                      <dd className="font-mono">
                        {parcel.surveySheetM2.toLocaleString("en-US")} m²
                      </dd>
                    </div>
                  )}
                  {parcel.measuredM2 && (
                    <div className="spec-row">
                      <dt>Family's KMZ</dt>
                      <dd className="font-mono">
                        {parcel.measuredM2.toLocaleString("en-US")} m²
                      </dd>
                    </div>
                  )}
                  <div className="spec-row">
                    <dt>Area</dt>
                    <dd>{parcel.areaGroupTitle ?? parcel.village}</dd>
                  </div>
                  <div className="spec-row">
                    <dt>Ownership share</dt>
                    <dd>{parcel.sharePct != null ? `${parcel.sharePct}%` : "—"}</dd>
                  </div>
                  <div className="spec-row">
                    <dt>Cadastre record</dt>
                    <dd>
                      {parcel.verified ? (
                        "Resolves in the public dataset"
                      ) : (
                        <span className="text-terracotta">Not on public record</span>
                      )}
                    </dd>
                  </div>
                  <div className="spec-row">
                    <dt>Status</dt>
                    <dd>For sale, direct from the family</dd>
                  </div>
                </dl>
                {parcel.cadastreLink && (
                  <a
                    href={parcel.cadastreLink}
                    target="_blank"
                    rel="noreferrer"
                    className="link-arrow mt-5 inline-flex"
                  >
                    Open the cadastral office record <ArrowUpRight size={12} />
                  </a>
                )}
                <p className="stamp mt-4 text-muted-2">
                  Price on enquiry · no agent commission
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="plate bg-ink-2 p-7">
                <p className="stamp stamp-gold">Take it with you</p>
                <div className="mt-5 space-y-3">
                  {downloads.length > 0 ? (
                    downloads.map((d) => (
                      <a
                        key={d.key}
                        href={asset(d.key)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-start gap-3 border border-line-2 p-4 transition-colors hover:border-ochre/50"
                      >
                        <Download size={16} className="mt-0.5 shrink-0 text-ochre" />
                        <span>
                          <span className="block text-sm text-ivory">{d.label}</span>
                          {d.hint && (
                            <span className="stamp mt-1 block text-[0.6rem] text-muted-2">
                              {d.hint}
                            </span>
                          )}
                        </span>
                      </a>
                    ))
                  ) : (
                    <p className="text-sm text-muted">
                      The survey files for this parcel are sent on request — ask
                      us and they are on their way the same day.
                    </p>
                  )}
                </div>
                {parcel.mapUrl && (
                  <a
                    href={parcel.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-arrow mt-5 inline-flex"
                  >
                    Open the location in Maps <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal>
              <div className="plate bg-ink-2 p-7">
                <p className="stamp stamp-gold">Ask about this parcel</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Mention {parcel.name} or ΚΑΕΚ {parcel.kaek} and we will send the
                  survey file, the documents we hold and directions to the gate.
                </p>
                <a href={enquiry} className="btn mt-6 w-full">
                  <Mail size={14} /> Enquire about {parcel.name}
                </a>
                <a
                  href={`tel:${CONTACT.phoneHref}`}
                  className="btn btn-ghost mt-3 w-full"
                >
                  {CONTACT.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <section className="border-t border-line-2 bg-ink-2 py-20">
        <div className="container">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display-md text-ivory">
              {sameArea.length ? `More at ${parcel.village}` : "Other parcels"}
            </h2>
            <Link href="/land" className="link-arrow">
              All {parcels.length} <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {neighbours.map((p, i) => (
              <ParcelCard key={p.slug} parcel={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}