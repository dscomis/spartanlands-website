import { useMemo, useState } from "react";
import { useSearch } from "wouter";
import Layout from "@/components/site/Layout";
import ParcelCard from "@/components/site/ParcelCard";
import Reveal from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { parcelM2, parcels, totals, type Parcel } from "@/data/site";

type Sort = "size-desc" | "size-asc" | "name" | "kaek";

const SIZE_BANDS = [
  { key: "all", label: "Any size", test: () => true },
  { key: "small", label: "Under 2,000 m²", test: (p: Parcel) => (parcelM2(p) ?? 0) < 2000 },
  {
    key: "mid",
    label: "2,000 – 10,000 m²",
    test: (p: Parcel) => (parcelM2(p) ?? 0) >= 2000 && (parcelM2(p) ?? 0) < 10000,
  },
  {
    key: "large",
    label: "10,000 – 30,000 m²",
    test: (p: Parcel) => (parcelM2(p) ?? 0) >= 10000 && (parcelM2(p) ?? 0) < 30000,
  },
  { key: "xlarge", label: "Over 30,000 m²", test: (p: Parcel) => (parcelM2(p) ?? 0) >= 30000 },
];

export default function Land() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const [village, setVillage] = useState(params.get("village") ?? "all");
  const [use, setUse] = useState(params.get("use") ?? "all");
  const [band, setBand] = useState("all");
  const [sort, setSort] = useState<Sort>("size-desc");

  const groups = useMemo(
    () => [...new Set(parcels.map((p) => p.areaGroup))].sort(),
    [],
  );
  const uses = useMemo(
    () => [...new Set(parcels.map((p) => p.useEn).filter(Boolean))].sort(),
    [],
  );

  const shown = useMemo(() => {
    const bandTest = SIZE_BANDS.find((b) => b.key === band)?.test ?? (() => true);
    const list = parcels.filter(
      (p) =>
        (village === "all" || p.areaGroup === village) &&
        (use === "all" || p.useEn === use) &&
        bandTest(p),
    );
    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "kaek") return a.kaek.localeCompare(b.kaek);
      const d = (parcelM2(a) ?? 0) - (parcelM2(b) ?? 0);
      return sort === "size-asc" ? d : -d;
    });
    return sorted;
  }, [village, use, band, sort]);

  const shownM2 = shown.reduce((s, p) => s + (p.officialM2 ?? 0), 0);

  return (
    <Layout
      title={`The Land — ${totals.parcels} parcels in Laconia · Spartan Lands`}
      description="Browse every parcel the Kostakos family holds: ΚΑΕΚ property ID, the cadastre's own area, land use, village and the survey boundary where the family holds one."
    >
      <section className="border-b border-line-2 bg-ink-2 pt-16 pb-12">
        <div className="container">
          <p className="stamp stamp-gold">The Land</p>
          <h1 className="display-xl mt-5 max-w-3xl text-ivory">
            Thirty-two parcels,
            <br />
            one family's holding.
          </h1>
          <p className="lede mt-6 max-w-2xl">
            Filter by area, by land use or by size. Every parcel carries the
            cadastre's own ΚΑΕΚ number and measured area, with the family's
            survey figures published beside them wherever they differ.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3">
            <p className="stamp">
              {totals.parcels} parcels · {totals.hectares} ha ·{" "}
              {totals.m2.toLocaleString("en-US")} m² official
            </p>
            <p className="stamp">
              {totals.villages.join(" · ")} · {totals.lakeside} near the water
            </p>
            <p className="stamp text-ochre/80">
              {totals.withPlate} with a boundary plate ·{" "}
              {totals.unverified === 1
                ? "1 ΚΑΕΚ to be checked"
                : `${totals.unverified} ΚΑΕΚ to be checked`}
            </p>
          </div>
        </div>
      </section>

      <Section className="!py-12">
        <div className="plate grid gap-px bg-line-2 md:grid-cols-4">
          <label className="bg-ink-2 p-5">
            <span className="stamp block">Area</span>
            <select
              className="field mt-3"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
            >
              <option value="all">All three areas</option>
              {groups.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label className="bg-ink-2 p-5">
            <span className="stamp block">Land use</span>
            <select
              className="field mt-3"
              value={use}
              onChange={(e) => setUse(e.target.value)}
            >
              <option value="all">Any use</option>
              {uses.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </label>
          <label className="bg-ink-2 p-5">
            <span className="stamp block">Size</span>
            <select
              className="field mt-3"
              value={band}
              onChange={(e) => setBand(e.target.value)}
            >
              {SIZE_BANDS.map((b) => (
                <option key={b.key} value={b.key}>
                  {b.label}
                </option>
              ))}
            </select>
          </label>
          <label className="bg-ink-2 p-5">
            <span className="stamp block">Order</span>
            <select
              className="field mt-3"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              <option value="size-desc">Largest first</option>
              <option value="size-asc">Smallest first</option>
              <option value="name">By name</option>
              <option value="kaek">By ΚΑΕΚ number</option>
            </select>
          </label>
        </div>

        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-4">
          <p className="stamp">
            Showing <span className="text-ivory">{shown.length}</span> of{" "}
            {parcels.length} parcels
          </p>
          <p className="stamp">
            {shownM2.toLocaleString("en-US")} m² in view ·{" "}
            {(shownM2 / 10000).toFixed(1)} ha ·{" "}
            {(shownM2 / 4046.86).toFixed(1)} acres
          </p>
        </div>

        {shown.length === 0 ? (
          <p className="py-20 text-center text-muted">
            No parcel matches that combination. Try widening the size band.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p, i) => (
              <Reveal key={p.slug} delay={Math.min(i, 6) * 60}>
                <ParcelCard parcel={p} index={i} />
              </Reveal>
            ))}
          </div>
        )}

        <p className="stamp mt-12 max-w-3xl leading-relaxed text-muted-2">
          Parcel identity, area and land use come from the Hellenic Cadastre's
          operating dataset. Where the family holds a KMZ survey file or a
          Klimatologio sheet, that figure is shown next to the cadastre's and any
          difference is stated in full. Nothing here is an appraisal.
        </p>
      </Section>
    </Layout>
  );
}