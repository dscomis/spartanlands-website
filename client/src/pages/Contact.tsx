import { useState } from "react";
import { Link } from "wouter";
import { Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";
import Layout from "@/components/site/Layout";
import Photo from "@/components/site/Photo";
import Reveal from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import { CONTACT, photos, parcels } from "@/data/site";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    parcel: "",
    message: "",
  });

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    form.parcel ? `Enquiry: ${form.parcel}` : "Enquiry — Spartan Lands",
  )}&body=${encodeURIComponent(
    [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : "",
      form.parcel ? `Parcel: ${form.parcel}` : "",
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n"),
  )}`;

  return (
    <Layout
      title="Contact the family — Spartan Lands, Laconia"
      description="Write, call or message the Kostakos family about any parcel of Laconia land: spartanlands99@gmail.com, +30 694 929 8608."
    >
      <section className="border-b border-line-2 bg-ink-2 pt-16 pb-14">
        <div className="container">
          <p className="stamp stamp-gold">Contact</p>
          <h1 className="display-xl mt-5 max-w-3xl text-ivory">
            Ask about any parcel.
            <br />
            We answer ourselves.
          </h1>
          <p className="lede mt-6 max-w-2xl">
            Tell us the parcel's name or its ΚΑΕΚ number. We will send the survey
            file, the documents we hold for it, and directions to walk the
            boundary on your own.
          </p>
        </div>
      </section>

      <Section className="!py-14">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-8">
            <Reveal>
              <div className="plate bg-ink-2 p-7">
                <p className="stamp stamp-gold">Direct to the family</p>
                <ul className="mt-5 space-y-4">
                  <li>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="flex items-start gap-3 hover:text-gold"
                    >
                      <Mail size={17} className="mt-0.5 shrink-0 text-ochre" />
                      <span>
                        <span className="block text-ivory">{CONTACT.email}</span>
                        <span className="stamp mt-1 block text-[0.6rem] text-muted-2">
                          Best for documents and detailed questions
                        </span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${CONTACT.phoneHref}`}
                      className="flex items-start gap-3 hover:text-gold"
                    >
                      <Phone size={17} className="mt-0.5 shrink-0 text-ochre" />
                      <span>
                        <span className="block text-ivory">{CONTACT.phone}</span>
                        <span className="stamp mt-1 block text-[0.6rem] text-muted-2">
                          Call or text · WhatsApp and Viber on the same number
                        </span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`sms:${CONTACT.phoneHref}`}
                      className="flex items-start gap-3 hover:text-gold"
                    >
                      <MessageSquare size={17} className="mt-0.5 shrink-0 text-ochre" />
                      <span className="block text-ivory">Send a text message</span>
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-muted">
                    <MapPin size={17} className="mt-0.5 shrink-0 text-terracotta" />
                    <span className="block">{CONTACT.region}</span>
                  </li>
                </ul>
                <p className="stamp mt-6 text-muted-2">
                  Greek time (GMT+2) · we answer within one working day
                </p>
              </div>
            </Reveal>

            <Reveal>
              <Photo
                name={photos.pakia}
                alt="Pakia, Laconia"
                className="aspect-4/3"
                veil={false}
              />
              <p className="stamp mt-3">
                Pakia — where most of the smaller parcels sit
              </p>
            </Reveal>
          </div>

          <Reveal>
            <form
              className="plate bg-ink-2 p-8"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailto;
              }}
            >
              <SectionHead
                stamp="Enquiry"
                title="Write to us"
                lede="Everything you write here opens a prepared message in your own email programme — nothing is stored on this site."
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="sm:col-span-1">
                  <span className="stamp">Your name *</span>
                  <input
                    required
                    className="field mt-2"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </label>
                <label className="sm:col-span-1">
                  <span className="stamp">Email *</span>
                  <input
                    required
                    type="email"
                    className="field mt-2"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label>
                  <span className="stamp">Phone</span>
                  <input
                    className="field mt-2"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>
                <label>
                  <span className="stamp">Parcel of interest</span>
                  <select
                    className="field mt-2"
                    value={form.parcel}
                    onChange={(e) => setForm({ ...form, parcel: e.target.value })}
                  >
                    <option value="">Not sure yet</option>
                    {parcels.map((p) => (
                      <option key={p.slug} value={`${p.name} (ΚΑΕΚ ${p.kaek})`}>
                        {p.name} · {p.village}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="sm:col-span-2">
                  <span className="stamp">What would you like to know? *</span>
                  <textarea
                    required
                    rows={6}
                    className="field mt-2"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Anything about the land, the documents, access, water, or visiting the area."
                  />
                </label>
              </div>
              <button type="submit" className="btn mt-7 w-full">
                <Send size={14} /> Send enquiry
              </button>
              <p className="stamp mt-4 text-muted-2">
                Or write directly to {CONTACT.email}
              </p>
              <p className="mt-6 text-xs leading-relaxed text-muted-2">
                We keep enquiries in our own mailbox to answer them; this site
                sets no cookies and runs no analytics. See the{" "}
                <Link href="/guides" className="text-ochre hover:text-gold">
                  guides
                </Link>{" "}
                for how a purchase proceeds.
              </p>
            </form>
          </Reveal>
        </div>
      </Section>
    </Layout>
  );
}