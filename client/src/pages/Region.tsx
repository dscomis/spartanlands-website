import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/site/Layout";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import { articles, photos } from "@/data/site";

const PLACES = [
  {
    name: "Molaoi",
    photo: photos.molaoiCastle,
    lede: "The market town of the plain, named — so the story goes — from the mulberries once grown there.",
    body: "Molaoi holds the area's shops, pharmacy, school and weekly market. Above it, the citadel on Vigla hill watched the plain as far as Monemvasia; north of town the Larnaca gorge runs past the ruined Paleopyrgos fort and watermills that have ground since Roman times. Two thirteenth-century chapels, St. George and Panagia at Kokolakis, keep their frescoes.",
    distances: [["Monemvasia", "45 min"], ["Gythio", "50 min"], ["Sparta", "1 h"], ["Athens", "3 h"]],
  },
  {
    name: "Pakia",
    photo: photos.pakia,
    lede: "A small village in the olive belt south of Molaoi, where most of the family's smaller parcels sit.",
    body: "Pakia has been farmland for as long as anyone records: olives on the terraces, a handful of houses and the road running on down to the coast. The parcels here — Kaberi, Kapelleri, Madra Kala, Koristra, Abeli Kala — are the small-holding pieces that made a village household self-sufficient.",
    distances: [["Elea beach", "15 min"], ["Molaoi", "12 min"], ["Neapoli", "35 min"]],
  },
  {
    name: "Elea",
    photo: photos.eleaHarbour,
    lede: "The family's seaside village: a harbour, a long beach, and about 350 residents.",
    body: "Obsidian tools found here put people in Elea in the Middle Palaeolithic. In the Mycenaean years the place was called Vianthini; a medieval tower on the high ground signalled the Mani in emergencies. The name comes from an olive tree under which Panagiotis Morantzis sold coffee from 1880 — \"let's go for coffee in Elia\". The harbour took its present shape in 1937; the church of St. Nikolaos still gives the best sunset.",
    distances: [["Elafonisos", "1 h + ferry"], ["Monemvasia", "50 min"], ["Gythio", "1 h 10"]],
  },
  {
    name: "The Mani",
    photo: photos.maniVillages,
    lede: "The peninsula to the south: tower villages, stone terraces and the coast road below the Taygetos.",
    body: "The Mani starts an hour south of Elea and ends at Cape Tainaron. It is dry, vertical and full of towers, Byzantine chapels and olive presses — the most exposed and the most photographed corner of Laconia.",
    distances: [["Areopoli", "1 h 30"], ["Vathia", "2 h"], ["Cape Tainaron", "2 h 15"]],
  },
];

export default function Region() {
  const peloponnese = articles["the-peloponnese-greece"];
  const lakonia = articles["lakonia-area"];
  const mani = articles["the-mani-peninsula"];
  const beaches = articles["top-10-beaches-on-the-mani-peninsula"];

  return (
    <Layout
      title="The Region — Molaoi, Pakia, Elea & the Mani · Spartan Lands"
      description="The Laconia olive belt around Molaoi, Pakia and Elea, with distances to Monemvasia, Gythio and the Mani peninsula."
    >
      <section className="relative h-[62vh] min-h-[420px] overflow-hidden">
        <Photo
          name={photos.peloponnese}
          alt="The Peloponnese"
          className="absolute inset-0 h-full w-full"
          priority
          veil={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/40 to-ink" />
        <div className="container relative flex h-full flex-col justify-end pb-14">
          <p className="stamp stamp-gold">The Region</p>
          <h1 className="display-xl mt-5 max-w-4xl text-ivory">
            Between the Larnaca gorge and the sea.
          </h1>
          <p className="lede mt-5 max-w-2xl">
            The south-eastern corner of the Peloponnese: olives on red-orange
            soil, Byzantine chapels in the hills and a coast that runs out to
            Elafonisos and the Mani.
          </p>
        </div>
      </section>

      <Section>
        <div className="space-y-24">
          {PLACES.map((p, i) => (
            <div
              key={p.name}
              className={`grid items-center gap-12 lg:grid-cols-2 ${
                i % 2 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <Photo
                  name={p.photo}
                  alt={p.name}
                  className="aspect-4/3"
                  veil={false}
                />
              </Reveal>
              <div>
                <SectionHead
                  stamp={`0${i + 1} · Village`}
                  title={p.name}
                  lede={p.lede}
                />
                <p className="mt-6 text-[1.02rem] leading-relaxed text-muted">
                  {p.body}
                </p>
                <dl className="mt-7 max-w-sm">
                  {p.distances.map(([k, v]) => (
                    <div className="spec-row" key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section className="border-y border-line-2 bg-ink-2 py-20">
        <div className="container">
          <SectionHead
            stamp="From the archive"
            title="What the old pages said about this place"
            lede="The essays carried over from the first version of this site — the peninsula's myths, the farms, the beaches and the festival calendar."
            align="center"
            gold
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[peloponnese, lakonia, mani, beaches].filter(Boolean).map((a, i) => (
              <Reveal key={a.slug} delay={i * 70}>
                <Link
                  href={`/guides/${a.slug}`}
                  className="plate block h-full bg-ink p-7 transition-colors hover:border-ochre/50"
                >
                  <p className="stamp stamp-gold">{a.group ?? "Guide"}</p>
                  <h3 className="mt-3 font-display text-2xl text-ivory">
                    {a.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                    {a.body[1] ?? a.body[0]}
                  </p>
                  <span className="link-arrow mt-5">
                    Read <ArrowUpRight size={13} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <SectionHead
            stamp="Getting here"
            title="Practical distances"
            lede="Times are by car from Molaoi, the family's base. Athens International is the usual arrival."
          />
          <dl className="max-w-xl">
            {[
              ["Athens International (ATH)", "3 h"],
              ["Kalamata International (KLX)", "1 h 30"],
              ["Monemvasia", "45 min"],
              ["Gythio & the Mani coast road", "50 min"],
              ["Elafonisos ferry (Pounta)", "1 h 20"],
              ["Sparta", "1 h"],
              ["Nearest beach — Elea", "15 min"],
              ["Nearest hospital — Sparta", "1 h"],
            ].map(([k, v]) => (
              <div className="spec-row" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </Layout>
  );
}
