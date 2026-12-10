import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Send } from "lucide-react";
import Layout from "@/components/site/Layout";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import { CONTACT, articles, photos } from "@/data/site";

const TERMS = [
  [
    "Who may refer",
    "Anyone. There is no registration, no account and no qualifying volume.",
  ],
  [
    "What counts",
    "You introduce a buyer who completes the purchase of one of the family's parcels.",
  ],
  [
    "The fee",
    "$750, paid once per completed purchase, whatever the size of the parcel.",
  ],
  [
    "When it is paid",
    "Within 30 days of the closing, by bank transfer or another method we agree.",
  ],
  [
    "Who cannot claim",
    "You may not refer yourself or an immediate family member, and the buyer must not already be in touch with us about that parcel.",
  ],
  [
    "How to submit",
    "Write to us with the buyer's name and contact details and the parcel you are introducing them to — that date records your referral.",
  ],
];

export default function Referral() {
  const source = articles["referral-bonus"];
  const [form, setForm] = useState({
    name: "",
    city: "",
    country: "",
    buyer: "",
    parcel: "",
    email: "",
  });

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    "Referral submission — Spartan Lands",
  )}&body=${encodeURIComponent(
    [
      `Referrer: ${form.name}`,
      `City: ${form.city}`,
      `Country: ${form.country}`,
      `Referrer email: ${form.email}`,
      "",
      `Buyer introduced: ${form.buyer}`,
      `Parcel / ΚΑΕΚ: ${form.parcel}`,
      "",
      "I understand the referral fee is paid after a completed purchase.",
    ].join("\n"),
  )}`;

  return (
    <Layout
      title="Referral Bonus — $750 for a completed purchase · Spartan Lands"
      description="Bring a buyer to a completed purchase of family land in Laconia and receive a $750 referral fee within 30 days of closing."
    >
      <section className="border-b border-line-2 bg-ink-2 pt-16 pb-14">
        <div className="container grid gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="stamp stamp-gold">Referral Bonus</p>
            <h1 className="display-xl mt-5 text-ivory">
              $750 for a buyer
              <br />
              who closes.
            </h1>
            <p className="lede mt-6 max-w-2xl">
              Most of the land we have sold went because somebody told somebody
              else about it. If you make that introduction and the purchase
              completes, we pay you for it.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#refer" className="btn">
                Submit a referral
              </a>
              <Link href="/land" className="btn btn-ghost">
                The parcels <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
          <Reveal>
            <Photo
              name={photos.herbs}
              alt="Herbs from the Laconia countryside"
              className="aspect-4/3"
              veil={false}
            />
            <p className="stamp mt-3">
              Introductions travel the same way news of the land always has
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <SectionHead
          stamp="The terms"
          title="Clear, and short."
          lede="These are the terms as they stand. The original wording carried over from the first version of the site is preserved in the guide below."
        />
        <dl className="mt-10 max-w-4xl">
          {TERMS.map(([k, v]) => (
            <Reveal key={k}>
              <div className="grid gap-2 border-b border-line py-5 md:grid-cols-[240px_1fr] md:gap-8">
                <dt className="stamp pt-1">{k}</dt>
                <dd className="text-parchment/90">{v}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
        <p className="stamp mt-8 text-muted-2">
          We may change or end this programme at any time; submissions already
          recorded stay valid.
        </p>
      </Section>

      <section id="refer" className="border-y border-line-2 bg-ink-2 py-20 scroll-mt-28">
        <div className="container grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHead
              stamp="Submit a referral"
              title="Tell us who, and which parcel."
              lede="Fill this in and it opens a message to the family with your referral already written out. We acknowledge every submission the same week."
            />
            {source && (
              <Link href="/guides/referral-bonus" className="link-arrow mt-8 inline-flex">
                Read the original terms <ArrowUpRight size={13} />
              </Link>
            )}
          </div>
          <form
            className="plate bg-ink p-8"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = mailto;
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="stamp">Your name *</span>
                <input
                  required
                  className="field mt-2"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label>
                <span className="stamp">City</span>
                <input
                  className="field mt-2"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </label>
              <label>
                <span className="stamp">Country</span>
                <input
                  className="field mt-2"
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                />
              </label>
              <label className="sm:col-span-2">
                <span className="stamp">Your email *</span>
                <input
                  required
                  type="email"
                  className="field mt-2"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
              <label className="sm:col-span-2">
                <span className="stamp">Buyer you are introducing *</span>
                <input
                  required
                  className="field mt-2"
                  placeholder="Name and email or phone"
                  value={form.buyer}
                  onChange={(e) => setForm({ ...form, buyer: e.target.value })}
                />
              </label>
              <label className="sm:col-span-2">
                <span className="stamp">Parcel or ΚΑΕΚ number</span>
                <input
                  className="field mt-2"
                  placeholder="e.g. Logaraki, or 301111006040"
                  value={form.parcel}
                  onChange={(e) => setForm({ ...form, parcel: e.target.value })}
                />
              </label>
            </div>
            <button type="submit" className="btn mt-7 w-full">
              <Send size={14} /> Send the referral
            </button>
            <p className="stamp mt-4 text-muted-2">
              Opens your email client, addressed to {CONTACT.email}
            </p>
          </form>
        </div>
      </section>

      {source && (
        <Section>
          <SectionHead
            stamp="From the archive"
            title="The original referral terms"
            lede="Kept word for word, as the family wrote them."
          />
          <div className="prose-classic mt-10 max-w-3xl">
            {source.body.slice(0, 6).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Section>
      )}
    </Layout>
  );
}