import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import Layout from "@/components/site/Layout";
import ParcelCard from "@/components/site/ParcelCard";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import Emblem from "@/components/site/Emblem";
import { CONTACT, asset, parcels, photos, quote, totals } from "@/data/site";

const FEATURED = [
  "likorema-main",
  "logaraki",
  "trizi-large",
  "karuni-laka",
  "koliakos",
  "zougri",
];

const STEPS = [
  {
    n: "I",
    title: "Read the parcel",
    body: "Every listing carries its ΚΑΕΚ property ID, the cadastre's own area in m², acres and stremmata, and the boundary taken from the family's own survey file.",
  },
  {
    n: "II",
    title: "Take the boundary with you",
    body: "Download the KMZ and open it in Google Earth or Maps on your phone. You drive to the exact corner of the field, not to a village postcode.",
  },
  {
    n: "III",
    title: "Build your packet",
    body: "The survey documents, cadastral extract and property ID go in one folder for your attorney — Greek or your own — to review before anything is signed.",
  },
  {
    n: "IV",
    title: "Deposit, then contract",
    body: "Earnest money and deposit, power of attorney if you cannot attend, and the final sales contract at the notary. The guides set out each step in order.",
  },
];

export default function Home() {
  const featured = FEATURED.map((s) => parcels.find((p) => p.slug === s)).filter(
    Boolean,
  ) as typeof parcels;
  const smallest = parcels
    .filter((p) => p.officialM2)
    .sort((a, b) => (a.officialM2 ?? 0) - (b.officialM2 ?? 0))[0];

  return (
    <Layout
      title="Spartan Lands — Greek land for sale, direct from the family"
      description="Thirty-two parcels of Laconia land — farms, olive ground, building plots and beach frontage — sold directly by the Kostakos family, with cadastral identity, boundaries and documents published for every parcel."
    >
      {/* ── hero ─────────────────────────────────────────────────────── */}
      <section className="relative">
        <div className="relative h-[80vh] min-h-[540px] w-full overflow-hidden grain">
          <Photo
            name={photos.molaoiCrossView}
            alt="Molaoi and the cross on the hill above the town, seen through the family's olive trees"
            className="absolute inset-0 h-full w-full"
            imgClassName="scale-105"
            priority
            veil={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/25 to-ink" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_25%,rgba(143,54,32,0.32),transparent_62%)]" />

          <div className="container relative flex h-full flex-col justify-end pb-12">
            <Reveal>
              <div className="flex items-center gap-4">
                <Emblem className="h-14 w-14" />
                <span className="stamp stamp-gold">
                  Κτήματα Κοστάκου · Molaoi, Pakia &amp; Elea
                </span>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="display-xl mt-7 max-w-4xl text-ivory">
                Land our family has
                <br />
                held for three
                <br />
                generations.
              </h1>
            </Reveal>
            <Reveal delay={260}>
              <p className="lede mt-6 max-w-xl">
                Thirty-two parcels in the Peloponnese — olive ground, farm land,
                building plots and beach frontage — sold by us, directly, with
                the cadastre's own numbers and the boundaries shown before you
                ever get on a plane.
              </p>
            </Reveal>
            <Reveal delay={380}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/land" className="btn">
                  See all {totals.parcels} parcels <ArrowRight size={14} />
                </Link>
                <Link href="/buying-direct" className="btn btn-ghost">
                  How buying direct works
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* record strip */}
        <div className="border-y border-line-2 bg-ink-2">
          <div className="container grid grid-cols-2 divide-line-2 md:grid-cols-4 md:divide-x">
            {[
              { k: "Parcels held", v: String(totals.parcels) },
              {
                k: "Hectares offered",
                v: `${totals.hectares.toLocaleString("en-US")}`,
              },
              { k: "Areas", v: totals.villages.join(" · ") },
              {
                k: "Smallest parcel",
                v: smallest ? `${(smallest.officialM2 ?? 0).toLocaleString("en-US")} m²` : "—",
              },
            ].map((s, i) => (
              <div key={s.k} className="px-5 py-7">
                <p className="stamp">{s.k}</p>
                <p className="mt-2 font-display text-3xl text-ivory md:text-4xl">
                  {s.v}
                </p>
                <span className="stamp mt-2 block text-muted-2 text-[0.6rem]">
                  {String(i + 1).padStart(2, "0")} / 04
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── the land ─────────────────────────────────────────────────── */}
      <Section id="land">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            stamp="The Land"
            title={
              <>
                Fields with names,
                <br />
                not postcodes.
              </>
            }
            lede="Koliakos, Zougri, Mavroteico, Logaraki, Hamoutsa — the family has called these parcels by name for eighty years. Each one is published with its property ID and its own boundary."
          />
          <Reveal delay={120}>
            <Link href="/land" className="link-arrow">
              All parcels <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <ParcelCard parcel={p} index={i} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ── the proof ────────────────────────────────────────────────── */}
      <section className="border-y border-line-2 bg-ink-2 py-20 md:py-28">
        <div className="container grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div className="plate">
              {featured[1] && asset(`plate/${featured[1].slug}`) && (
                <img
                  src={asset(`plate/${featured[1].slug}`)}
                  alt={`Survey plate of ${featured[1].name}`}
                  className="w-full"
                  loading="lazy"
                />
              )}
              <div className="flex items-center justify-between border-t border-line px-4 py-3">
                <p className="stamp">
                  {featured[1]?.name} · ΚΑΕΚ {featured[1]?.kaek}
                </p>
                <p className="stamp text-ochre/80">
                  {featured[1]?.measuredM2?.toLocaleString("en-US")} m² from KMZ
                </p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHead
              stamp="Surveyed, not sketched"
              title="Every boundary is a file you can open."
              lede="We do not draw our own maps. Each parcel's outline is taken from the KMZ survey file the family holds and is shown over satellite imagery, so the shape you see is the shape on the ground."
            />
            <dl className="mt-9">
              <div className="spec-row">
                <dt>Property ID</dt>
                <dd>Greek ΚΑΕΚ number, 12 digits</dd>
              </div>
              <div className="spec-row">
                <dt>Area</dt>
                <dd>Measured from the boundary, m² · acres · stremmata</dd>
              </div>
              <div className="spec-row">
                <dt>Documents</dt>
                <dd>Cadastral extract and plot diagram where held</dd>
              </div>
              <div className="spec-row">
                <dt>Where a figure disagrees</dt>
                <dd>Both are published, side by side</dd>
              </div>
            </dl>
            <Link href="/land" className="btn mt-9">
              Walk a parcel from your phone
            </Link>
          </div>
        </div>
      </section>

      {/* ── the region ───────────────────────────────────────────────── */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <SectionHead
              stamp="The Region"
              title={
                <>
                  Between the Larnaca
                  <br />
                  gorge and the sea.
                </>
              }
              lede="Molaoi, Pakia and Elea sit in the olive belt of Laconia, an hour from Monemvasia and Gythio, with the Mani peninsula to the south."
            />
            <dl className="mt-8">
              <div className="spec-row">
                <dt>Molaoi</dt>
                <dd>Byzantine chapels, the castle above the gorge</dd>
              </div>
              <div className="spec-row">
                <dt>Pakia</dt>
                <dd>Small village in the olive belt, south of Molaoi</dd>
              </div>
              <div className="spec-row">
                <dt>Elea</dt>
                <dd>Fishing harbour, long sandy beach, 350 residents</dd>
              </div>
              <div className="spec-row">
                <dt>Distances</dt>
                <dd>Monemvasia 45′, Gythio 50′, Athens 3 h</dd>
              </div>
            </dl>
            <Link href="/region" className="link-arrow mt-8 inline-flex">
              The region in full <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Reveal className="col-span-2">
              <Photo
                name={photos.eleaSunset}
                alt="Sunset over the bay at Elea"
                className="aspect-16/9"
                veil={false}
              />
            </Reveal>
            <Reveal delay={80}>
              <Photo
                name={photos.olive}
                alt="Olive boughs"
                className="aspect-4/5"
                veil={false}
              />
            </Reveal>
            <Reveal delay={160}>
              <Photo
                name={photos.mystras}
                alt="The Byzantine chapel at Mystras"
                className="aspect-4/5"
                veil={false}
              />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ── buying direct ────────────────────────────────────────────── */}
      <section className="border-y border-line-2 bg-ink-2 py-20 md:py-28">
        <div className="container">
          <SectionHead
            stamp="Buying Direct"
            title="No agent. No commission. Four steps."
            lede="Our family has held this land for over seventy-seven years. Buying it from us directly removes the middle of the transaction, not the legal care around it."
            align="center"
            gold
          />
          <div className="mt-16 grid gap-px border border-line-2 bg-line-2 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90} className="bg-ink-2 p-7">
                <p className="font-display text-4xl text-ochre/70">{s.n}</p>
                <h3 className="mt-4 font-display text-2xl text-ivory">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link href="/buying-direct" className="btn">
              The full process &amp; costs
            </Link>
            <Link href="/guides" className="btn btn-ghost">
              Read the guides
            </Link>
          </div>
        </div>
      </section>

      {/* ── the family ───────────────────────────────────────────────── */}
      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Photo
              name={photos.peloponnese}
              alt="The Peloponnese"
              className="aspect-4/3"
              veil={false}
            />
            <p className="stamp mt-3">
              The Peloponnese · the land the family stayed for
            </p>
          </Reveal>
          <div>
            <SectionHead
              stamp="The Family"
              title="Emanuel Kostakos left Molaoi in 1946. He never stopped writing home."
              lede="What he wrote about the village, the civil war that scattered it and the memorial raised to those who did not return is the reason this land is still in one pair of hands."
            />
            <blockquote className="mt-8 border-l-2 border-terracotta pl-5">
              <p className="font-display text-2xl italic leading-snug text-parchment">
                “{quote.text}”
              </p>
              <footer className="stamp mt-3">
                {quote.author} · {quote.role}
              </footer>
            </blockquote>
            <Link href="/family" className="link-arrow mt-8 inline-flex">
              Read the family story <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </Section>

      {/* ── referral + contact ───────────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-line-2">
        <Photo
          name={photos.coast}
          alt="Rocky coast in the Peloponnese"
          className="absolute inset-0 h-full w-full"
          veil={false}
        />
        <div className="absolute inset-0 bg-ink/85" />
        <div className="container relative grid gap-12 py-20 md:py-24 lg:grid-cols-2">
          <div>
            <p className="stamp stamp-gold">Referral Bonus</p>
            <h2 className="display-lg mt-4 text-ivory">
              Know someone looking for land in Greece?
            </h2>
            <p className="lede mt-5 max-w-md">
              Bring a buyer to a completed purchase and we pay a $750 referral
              fee within 30 days of closing. Anyone may refer — the buyer simply
              must not already be in touch with us.
            </p>
            <Link href="/referral" className="link-arrow mt-7 inline-flex">
              The referral terms <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="plate self-start bg-ink-2/90 p-8">
            <p className="stamp stamp-gold">Talk to the family</p>
            <p className="mt-4 font-display text-3xl text-ivory">
              Ask about any parcel.
            </p>
            <p className="mt-3 text-sm text-muted">
              Tell us the parcel name or its ΚΑΕΚ number and we will send the
              survey file, the documents and directions.
            </p>
            <div className="mt-6 space-y-3">
              <a
                className="flex items-center gap-3 text-ivory hover:text-gold"
                href={`mailto:${CONTACT.email}`}
              >
                <span className="stamp text-muted-2">Email</span>
                <span>{CONTACT.email}</span>
              </a>
              <a
                className="flex items-center gap-3 text-ivory hover:text-gold"
                href={`tel:${CONTACT.phoneHref}`}
              >
                <span className="stamp text-muted-2">Phone</span>
                <span>{CONTACT.phone}</span>
              </a>
              <p className="flex items-center gap-3 text-muted">
                <MapPin size={15} className="text-terracotta" />
                {CONTACT.region}
              </p>
            </div>
            <Link href="/contact" className="btn mt-7">
              Send an enquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
