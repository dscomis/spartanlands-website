import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/site/Layout";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import Emblem from "@/components/site/Emblem";
import { photos, totals } from "@/data/site";

const TIMELINE = [
  {
    year: "1915",
    title: "Molaoi",
    body: "Emanuel Kostakos is born into a village household in the Laconia plain, in a Greece still finding its modern shape.",
  },
  {
    year: "1936",
    title: "Twenty-one years old, and gone",
    body: "He leaves for America at twenty-one. Ten years in Great Neck, New York, selling hot dogs and Coca-Cola from a horse-drawn carriage.",
  },
  {
    year: "1946",
    title: "He comes home and buys the land",
    body: "With ten years of American savings he returns to Molaoi and buys the farms and parcels this site sells today. It is the same year the civil war begins in earnest.",
  },
  {
    year: "1947",
    title: "Emanuel and Leonidas",
    body: "He and his cousin Leonidas are taken in the village of Molaoi by communist irregulars and killed. Their bodies are thrown into a mass grave, unmarked.",
  },
  {
    year: "1946–1949",
    title: "The country counted its dead",
    body: "By common estimate about 158,000 Greeks died in the civil war — from fighting, executions by death squads on both sides, disease and starvation. Whole villages emptied.",
  },
  {
    year: "1972",
    title: "The grave is found",
    body: "The descendants of the victims find the mass grave in Molaoi and arrange a proper burial, a service and a cemetery.",
  },
  {
    year: "Today",
    title: "A monument by the square",
    body: "The family raised a memorial near the town square in Molaoi that still stands. Emanuel's descendants read the names aloud. The land he bought has never left the family's hands.",
  },
];

export default function Family() {
  return (
    <Layout
      title="The Family — Emanuel Kostakos and the land at Molaoi · Spartan Lands"
      description="Emanuel Kostakos left Molaoi at twenty-one, bought the family's land in 1946, and was killed in the Greek Civil War. His descendants still hold the ground."
    >
      <section className="relative overflow-hidden border-b border-line-2">
        <div className="grid lg:grid-cols-2">
          <Photo
            name={photos.peloponnese}
            alt="The plain of Laconia"
            className="h-[52vh] w-full lg:h-auto"
            priority
            veil={false}
          />
          <div className="bg-ink-2 px-6 py-16 sm:px-12 lg:py-24">
            <div className="container !px-0">
              <Reveal>
                <Emblem className="h-16 w-16" />
              </Reveal>
              <Reveal delay={100}>
                <p className="stamp stamp-gold mt-7">The Family</p>
                <h1 className="display-xl mt-5 text-ivory">
                  One man bought
                  <br />
                  this land in 1946.
                  <br />
                  <span className="text-ochre">It never left.</span>
                </h1>
              </Reveal>
              <Reveal delay={220}>
                <p className="lede mt-7 max-w-xl">
                  The parcel files, the survey boundaries and the ΚΑΕΚ numbers on
                  this site all describe ground bought by a twenty-one-year-old
                  emigrant who came home to Molaoi with ten years of New York
                  savings — and was killed within a year of buying it.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHead
              stamp="1878 — today"
              title="The story, plainly told."
              lede="This is family history, not marketing copy. We tell it because the land is inseparable from it."
            />
            <dl className="mt-8">
              <div className="spec-row">
                <dt>Land held</dt>
                <dd>Since 1946</dd>
              </div>
              <div className="spec-row">
                <dt>Parcels today</dt>
                <dd>{totals.parcels} surveyed pieces</dd>
              </div>
              <div className="spec-row">
                <dt>Villages</dt>
                <dd>{totals.villages.join(" · ")}</dd>
              </div>
              <div className="spec-row">
                <dt>Memorial</dt>
                <dd>Near the square, Molaoi</dd>
              </div>
            </dl>
          </div>

          <ol className="relative border-l border-line-2">
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 60} className="relative pb-12 pl-9">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-terracotta ring-4 ring-ink" />
                <p className="stamp stamp-gold">{t.year}</p>
                <h3 className="mt-2 font-display text-3xl text-ivory">{t.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">{t.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <section className="border-y border-line-2 bg-ink-2 py-20">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead
              stamp="Why it matters to a buyer"
              title="You are buying from the people who own it."
            />
            <div className="prose-classic mt-8">
              <p>
                There is no agency, no chain of intermediaries and no commission
                added on top. The person who answers your email is the person
                whose name is on the title, and the surveys we publish are the
                family's own files.
              </p>
              <p>
                That also means we can tell you what we do not know. Where the
                surveyed area of a parcel disagrees with an old listing figure,
                both numbers appear on the parcel page, and the survey file is
                there for you to check.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/land" className="btn">
                See the land
              </Link>
              <Link href="/buying-direct" className="btn btn-ghost">
                How buying works
              </Link>
            </div>
          </div>
          <Reveal>
            <Photo
              name={photos.eleaSunset}
              alt="Sunset on the Laconia coast"
              className="aspect-4/3"
              veil={false}
            />
            <p className="stamp mt-3">
              The coast at Elea — one of the family's three villages
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Emblem className="mx-auto h-14 w-14" />
          <p className="mt-8 font-display text-3xl italic leading-snug text-parchment md:text-4xl">
            “Small opportunities are often the beginning of great enterprises.”
          </p>
          <p className="stamp mt-5">Demosthenes · Orator of the 4th century BC</p>
          <p className="mt-10 text-sm text-muted">
            The quotation the family put on the first version of this site — and
            kept.
          </p>
          <Link href="/contact" className="link-arrow mt-8 inline-flex">
            Write to the family <ArrowUpRight size={13} />
          </Link>
        </div>
      </Section>
    </Layout>
  );
}