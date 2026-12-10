import { Link } from "wouter";
import { ArrowUpRight, Download, FileText, Phone } from "lucide-react";
import Layout from "@/components/site/Layout";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import { CONTACT, articles, photos } from "@/data/site";

const STEPS = [
  {
    n: "01",
    title: "Choose the ground",
    body: "Start from the parcel index. Filter by village, by land use or by size, and read the record: ΚΑΕΚ property ID, the cadastre's area in m², acres and stremmata, land use and the boundary where we hold one.",
    guide: "why-use-spartanlands-com",
  },
  {
    n: "02",
    title: "Walk it before you commit",
    body: "Download the KMZ from the parcel page and open it in Google Earth or Google Maps on your phone. You drive to the exact boundary on your own timetable — nobody has to meet you.",
    guide: "how-to-use-your-smartphone-to-navigate-to-the-listing",
  },
  {
    n: "03",
    title: "Build your packet",
    body: "Property description, ΚΑΕΚ number, the cadastral extract and plot diagram where held, sample contracts and the GPS boundary. One folder for your lawyer, Greek or your own.",
    guide: "official-gps-ownership-and-survey-coordinates",
  },
  {
    n: "04",
    title: "Get a Greek tax number",
    body: "Nothing can be registered in your name without an AFM. You can apply in person at any tax office (DOY) or by giving power of attorney to a lawyer in Greece.",
    guide: "how-to-obtain-a-tax-id-number",
  },
  {
    n: "05",
    title: "Deposit and earnest money",
    body: "A deposit agreement fixes the price and takes the property off the market while title is checked. The earnest money agreement sets what happens if either side withdraws.",
    guide: "how-to-transfer-deposits-for-your-purchase",
  },
  {
    n: "06",
    title: "Lawyer, notary, contract",
    body: "Your lawyer checks title and encumbrances at the land registry. The final sales contract is signed before a Greek notary; if you cannot travel, a power of attorney covers you.",
    guide: "final-sales-contract",
  },
  {
    n: "07",
    title: "Taxes and registration",
    body: "Property transfer tax is paid before signing and the deed is registered at the land registry. Your lawyer handles both and returns the registered deed to you.",
    guide: "greek-real-estate-market-guide-for-foreign-buyers",
  },
  {
    n: "08",
    title: "The land is yours",
    body: "You hold a registered Greek title deed, a ΚΑΕΚ number and the survey file. There is no ongoing obligation to us: no management fee, no agent, no commission.",
    guide: "the-process-of-buying-a-property-in-greece-a-step-by-step-guide",
  },
];

const COSTS = [
  ["Property transfer tax", "3.09%", "On the contract value, paid before the notary signs"],
  ["Notary", "≈ 1 – 1.5%", "Set by the Greek state scale for the contract value"],
  ["Land registry", "≈ 0.5%", "Registration of the deed in your name"],
  ["Your lawyer", "≈ 1 – 1.5%", "Title search, drafting, representation"],
  ["Agent commission", "0%", "We sell our own land; nothing is added by us"],
];

const PACKET = [
  "Property description and ΚΑΕΚ number",
  "Boundary file (KMZ) for Google Earth",
  "Cadastral extract (Apospasma) where held",
  "Cadastral plot diagram (KD) where held",
  "Sample deposit and earnest money agreements",
  "Sample final sales contract",
];

export default function BuyingDirect() {
  const legal = articles["final-sales-contract"];
  const deposit = articles["earnest-money-deposit-agreement"];

  return (
    <Layout
      title="Buying Direct — the process and the costs · Spartan Lands"
      description="Buying land in Greece directly from the family: the eight steps, the documents you need, indicative purchase costs and how to walk a parcel before you commit."
    >
      <section className="border-b border-line-2 bg-ink-2 pt-16 pb-14">
        <div className="container grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="stamp stamp-gold">Buying Direct</p>
            <h1 className="display-xl mt-5 text-ivory">
              We removed the agent.
              <br />
              We kept the lawyers.
            </h1>
            <p className="lede mt-6 max-w-2xl">
              The family has held these parcels for more than seventy-seven
              years. Selling them ourselves takes the commission out of the
              transaction — not the legal care around it. Everything below is the
              order in which it actually happens.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/land" className="btn">
                Choose a parcel
              </Link>
              <a href={`tel:${CONTACT.phoneHref}`} className="btn btn-ghost">
                <Phone size={14} /> {CONTACT.phone}
              </a>
            </div>
          </div>
          <Reveal>
            <Photo
              name={photos.table}
              alt="A table laid in the Greek manner"
              className="aspect-4/3"
              veil={false}
            />
            <p className="stamp mt-3">
              Greek transactions end at a table — the notary's, or ours
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <SectionHead
          stamp="Step by step"
          title="Eight steps, in order."
          lede="Each step links to the guide that explains it in full, written for buyers who have never bought in Greece before."
          align="center"
        />
        <div className="mt-14 grid gap-px border border-line-2 bg-line-2 md:grid-cols-2">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={(i % 2) * 80} className="bg-ink-2 p-8">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-display text-5xl text-ochre/60">{s.n}</p>
                <Link
                  href={`/guides/${s.guide}`}
                  className="link-arrow shrink-0"
                >
                  Guide <ArrowUpRight size={12} />
                </Link>
              </div>
              <h3 className="mt-4 font-display text-2xl text-ivory">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="border-y border-line-2 bg-ink-2 py-20">
        <div className="container grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              stamp="What it costs"
              title="Indicative purchase costs"
              lede="Figures for guidance only — Greek taxes and scales change, and your lawyer's quote is the one that counts."
            />
            <dl className="mt-8">
              {COSTS.map(([k, v, note]) => (
                <div className="spec-row" key={k}>
                  <dt>{k}</dt>
                  <dd className="text-right">
                    <span className="block font-mono text-gold">{v}</span>
                    <span className="mt-1 block text-xs text-muted-2">{note}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="stamp mt-6 text-muted-2">
              Budget roughly 6 – 8% of the contract value in total, excluding our
              price.
            </p>
          </div>

          <div>
            <SectionHead
              stamp="Your packet"
              title="What we send you"
              lede="Everything on this list comes from the parcel page, or from us on request."
            />
            <ul className="mt-8 space-y-3">
              {PACKET.map((p) => (
                <li key={p} className="flex items-start gap-3 border-b border-line pb-3">
                  <FileText size={16} className="mt-1 shrink-0 text-ochre" />
                  <span className="text-sm text-parchment/90">{p}</span>
                </li>
              ))}
            </ul>
            <Link href="/guides" className="btn mt-8">
              <Download size={14} /> Read the guides
            </Link>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          {[deposit, legal].filter(Boolean).map((a, i) => (
            <Reveal key={a.slug} delay={i * 80}>
              <Link
                href={`/guides/${a.slug}`}
                className="plate block h-full bg-ink-2 p-8 transition-colors hover:border-ochre/50"
              >
                <p className="stamp stamp-gold">{a.group}</p>
                <h3 className="mt-3 font-display text-3xl text-ivory">{a.title}</h3>
                <div className="prose-classic mt-4">
                  {(a.body ?? []).slice(0, 2).map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <span className="link-arrow mt-4">
                  Read in full <ArrowUpRight size={13} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="border-t border-line-2 bg-ink-2 py-16">
        <div className="container flex flex-wrap items-center justify-between gap-8">
          <div>
            <p className="stamp stamp-gold">One caution we owe you</p>
            <h2 className="display-md mt-3 max-w-2xl text-ivory">
              Land in Greece is bought with paperwork, not handshakes.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              The family's ownership is old and continuous, but every transfer
              still has to be checked against the land registry, cleared of
              encumbrances and registered in your name. Please treat any
              purchase here as a legal transaction, exactly as you would at
              home.
            </p>
          </div>
          <Link href="/contact" className="btn">
            Ask us anything
          </Link>
        </div>
      </section>
    </Layout>
  );
}