import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Layout from "@/components/site/Layout";
import Reveal from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import NotFound from "./NotFound";
import { CONTACT, articleGroupLabel, articles, guideGroups } from "@/data/site";

export default function Guide() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? articles[slug] : undefined;
  if (!article) return <NotFound />;

  const group = guideGroups.find((g) => g.slugs.includes(article.slug));
  const siblings = (group?.slugs ?? [])
    .filter((s) => s !== article.slug && articles[s])
    .slice(0, 6);

  return (
    <Layout
      title={`${article.title} · Spartan Lands Guides`}
      description={article.body[1]?.slice(0, 200)}
    >
      <section className="border-b border-line-2 bg-ink-2 pt-12 pb-10">
        <div className="container">
          <Link href="/guides" className="link-arrow">
            <ArrowLeft size={13} /> All guides
          </Link>
          <p className="stamp stamp-gold mt-8">{articleGroupLabel(article.slug)}</p>
          <h1 className="display-lg mt-5 max-w-4xl text-ivory">{article.title}</h1>
          <div className="meander mt-7 w-40" />
        </div>
      </section>

      <Section className="!py-14">
        <div className="grid gap-16 lg:grid-cols-[1fr_320px]">
          <article className="prose-classic max-w-3xl">
            {article.body.map((p, i) => (
              <Reveal key={p.slice(0, 32) + i} delay={Math.min(i, 4) * 40}>
                <p>{p}</p>
              </Reveal>
            ))}
            <div className="mt-14 border-t border-line pt-8">
              <p className="stamp">
                Written for buyers at Spartan Lands · {CONTACT.region}
              </p>
              <p className="mt-3 text-sm text-muted">
                This is practical guidance, not legal advice. Confirm every step
                with a Greek lawyer or notary before you commit money.
              </p>
            </div>
          </article>

          <aside className="space-y-10 lg:sticky lg:top-32 lg:self-start">
            <div className="plate bg-ink-2 p-6">
              <p className="stamp stamp-gold">Same subject</p>
              <ul className="mt-4 space-y-3">
                {siblings.map((s) => (
                  <li key={s}>
                    <Link
                      href={`/guides/${s}`}
                      className="flex items-start justify-between gap-3 text-sm text-muted hover:text-ivory"
                    >
                      <span>{articles[s].title}</span>
                      <ArrowUpRight size={13} className="mt-1 shrink-0 text-ochre" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="plate bg-ink-2 p-6">
              <p className="stamp stamp-gold">Next step</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Choose a parcel, take its boundary file and walk the ground
                yourself before anything else.
              </p>
              <Link href="/land" className="btn mt-5 w-full">
                The 32 parcels
              </Link>
              <a
                href={`mailto:${CONTACT.email}`}
                className="btn btn-ghost mt-3 w-full"
              >
                Ask a question
              </a>
            </div>
          </aside>
        </div>
      </Section>
    </Layout>
  );
}