import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/site/Layout";
import Reveal from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import Photo from "@/components/site/Photo";
import { articles, guideGroups, photos } from "@/data/site";

export default function Guides() {
  return (
    <Layout
      title="Guides — buying land in Greece, explained · Spartan Lands"
      description="Long-form guides on buying property in Greece: tax numbers, TAXISnet, power of attorney, deposits, the final contract, and everything worth knowing about Laconia and the Mani."
    >
      <section className="relative h-[48vh] min-h-[360px] overflow-hidden">
        <Photo
          name={photos.temple}
          alt="Ancient Greek temple columns"
          className="absolute inset-0 h-full w-full"
          priority
          veil={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/50 to-ink" />
        <div className="container relative flex h-full flex-col justify-end pb-14">
          <p className="stamp stamp-gold">Guides</p>
          <h1 className="display-xl mt-5 max-w-3xl text-ivory">
            Buying land in Greece,
            <br />
            written out properly.
          </h1>
          <p className="lede mt-5 max-w-2xl">
            {Object.keys(articles).length} essays — the legal steps, the money,
            the paperwork, and the place you are buying into. Carried over from
            the first version of this site and kept current.
          </p>
        </div>
      </section>

      {guideGroups.map((group, gi) => (
        <Section
          key={group.key}
          className={gi % 2 ? "border-y border-line-2 bg-ink-2" : ""}
        >
          <SectionHead stamp={`0${gi + 1} · Guides`} title={group.label} lede={group.blurb} />
          <div className="mt-12 grid gap-px border border-line-2 bg-line-2 md:grid-cols-2 lg:grid-cols-3">
            {group.slugs.map((slug, i) => {
              const a = articles[slug];
              if (!a) return null;
              return (
                <Reveal
                  key={slug}
                  delay={Math.min(i, 5) * 60}
                  className={gi % 2 ? "bg-ink-2" : "bg-ink"}
                >
                  <Link
                    href={`/guides/${slug}`}
                    className="flex h-full flex-col p-7 transition-colors hover:bg-umber/40"
                  >
                    <p className="stamp text-muted-2">
                      {String(i + 1).padStart(2, "0")} · {a.body.length} sections
                    </p>
                    <h3 className="mt-3 font-display text-2xl leading-tight text-ivory">
                      {a.title}
                    </h3>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted">
                      {a.body[1] ?? a.body[0]}
                    </p>
                    <span className="link-arrow mt-auto pt-5">
                      Read <ArrowUpRight size={12} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Section>
      ))}
    </Layout>
  );
}