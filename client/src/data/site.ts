import parcelsRaw from "./parcels.json";
import articlesRaw from "./articles.json";
import assets from "./assets.json";

export type Attachment = { name: string; href: string; label: string };

export type DownloadItem = { key: string; label: string; hint?: string };

export type Parcel = {
  slug: string;
  name: string;
  alias?: string | null;
  kaek: string;
  village: string;
  areaGroup: string;
  areaGroupTitle?: string;
  areaGroupGreek?: string;
  useGreek: string;
  useEn: string;
  sharePct: number | null;
  /** the cadastre's own polygon measurement, in m² */
  officialM2: number | null;
  /** the Klimatologio survey sheet figure, where the family holds one */
  surveySheetM2: number | null;
  /** measured from the family's own KMZ boundary */
  measuredM2?: number;
  /** what the old spartanlands.com listing stated */
  legacyM2?: number | null;
  verified: boolean;
  cadastreLink?: string;
  centroid?: [number, number];
  mapUrl?: string;
  waterfront?: string | null;
  coastM?: number | null;
  contextPhoto?: string;
  downloads?: DownloadItem[];
  note?: string;
};

export type Article = {
  slug: string;
  title: string;
  body: string[];
  images: string[];
  group?: string;
};

const assetMap = assets as Record<string, string>;

/** Resolve a recovered photo, a rendered plate or a survey file to its URL. */
export function asset(key: string): string {
  return assetMap[key] ?? "";
}

export const parcels = parcelsRaw as unknown as Parcel[];
export const articles = articlesRaw as unknown as Record<string, Article>;

export const CONTACT = {
  email: "spartanlands99@gmail.com",
  phone: "+30 694 929 8608",
  phoneHref: "+306949298608",
  region: "Molaoi, Pakia & Elea, Laconia, Peloponnese, Greece",
};

export const quote = {
  text: "Small opportunities are often the beginning of great enterprises.",
  author: "Demosthenes",
  role: "Orator of the 4th century BC",
};

export const villages = ["Molaoi", "Pakia", "Elea"] as const;
export const landUses = [
  "Cultivated farmland",
  "Tree crop — olive grove",
  "Urban unbuilt land",
  "Residential (house)",
] as const;

export const totals = (() => {
  const m2 = parcels.reduce((sum, p) => sum + (p.officialM2 ?? 0), 0);
  const withPlate = parcels.filter((p) => p.centroid).length;
  return {
    parcels: parcels.length,
    withDetail: parcels.filter((p) => p.kaek).length,
    withPlate,
    m2,
    hectares: Math.round((m2 / 10000) * 10) / 10,
    stremmata: Math.round(m2 / 1000),
    lakeside: parcels.filter((p) => (p.coastM ?? 99999) <= 500).length,
    biggest: Math.max(...parcels.map((p) => p.officialM2 ?? 0)),
    smallest: Math.min(...parcels.map((p) => p.officialM2 ?? Infinity)),
    unverified: parcels.filter((p) => !p.verified).length,
    villages: [...new Set(parcels.map((p) => p.village).filter(Boolean))].sort(),
  };
})();

export function parcelBySlug(slug: string): Parcel | undefined {
  return parcels.find((p) => p.slug === slug);
}

export function formatM2(v: number | null | undefined): string {
  if (!v) return "—";
  return v.toLocaleString("en-US") + " m²";
}

/** The figure the site leads with: the cadastre's own measurement. */
export function parcelM2(p: Parcel): number | null {
  return p.officialM2 ?? p.measuredM2 ?? null;
}

export function formatSize(p: Parcel): string {
  return formatM2(parcelM2(p));
}

export function formatAcres(v: number | null | undefined): string {
  if (!v) return "—";
  return (v / 4046.86).toFixed(2) + " acres";
}

export function formatStremmata(v: number | null | undefined): string {
  if (!v) return "—";
  return (v / 1000).toFixed(2) + " stremmata";
}

/** Plain-English land use, Greek kept alongside. */
export function useLabel(p: Parcel): string {
  if (!p.useGreek) return "—";
  return p.useEn && p.useEn !== p.useGreek ? `${p.useEn} · ${p.useGreek}` : p.useGreek;
}

/** Articles grouped the way the old site's menu grouped them. */
export const guideGroups: { key: string; label: string; blurb: string; slugs: string[] }[] = [
  {
    key: "buy",
    label: "Buying in Greece",
    blurb:
      "How an owner-direct purchase actually runs — the market, the steps, the documents and what it costs.",
    slugs: [
      "why-use-spartanlands-com",
      "greek-real-estate-market-guide-for-foreign-buyers",
      "the-process-of-buying-a-property-in-greece-a-step-by-step-guide",
      "finding-property-and-closing-the-deal",
      "how-to-use-your-smartphone-to-navigate-to-the-listing",
      "official-gps-ownership-and-survey-coordinates",
    ],
  },
  {
    key: "legal",
    label: "Tax, legal & money",
    blurb:
      "Tax ID, TAXISnet, power of attorney, deposits and the final contract — in the order you will meet them.",
    slugs: [
      "how-to-obtain-a-tax-id-number",
      "what-is-taxisnet",
      "power-of-attorney",
      "how-to-transfer-deposits-for-your-purchase",
      "earnest-money-deposit-agreement",
      "final-sales-contract",
    ],
  },
  {
    key: "place",
    label: "The place, the food, the seasons",
    blurb:
      "Laconia and the Mani: the villages around the land, what grows there, what is cooked, and where to swim.",
    slugs: [
      "the-peloponnese-greece",
      "lakonia-area",
      "the-mani-peninsula",
      "lakonia-farming-production",
      "farming-is-a-way-of-life-in-greece",
      "the-mediterranean-diet",
      "top-10-beaches-on-the-mani-peninsula",
      "wines-and-festivals-in-the-mani-area",
      "fun-facts-molai-properties",
      "fun-facts-pakia-sites",
      "fun-facts-for-elea-beach",
    ],
  },
];

export const guides = guideGroups.flatMap((g) =>
  g.slugs
    .map((s) => articles[s])
    .filter(Boolean)
    .map((a) => ({ ...a, group: g.label })),
);

export function articleGroupLabel(slug: string): string {
  const g = guideGroups.find((x) => x.slugs.includes(slug));
  return g ? g.label : "Guides";
}

/* ── photography, grouped for the places it is actually used ─────────── */
export const photos = {
  hero: "2024_06_Picture13",
  chapel: "hero2",
  molaoiCrossView: "molaoi-cross-view",
  olive: "2024_06_olive-tree-brunch-1",
  elea: "2024_08_Elea-1",
  eleaHarbour: "2024_08_Elea-Harbaor",
  eleaSunset: "2024_08_Elea-Sunset-1",
  eleaSettlement: "2024_06_settlement-of-elea",
  pakia: "2024_08_pakia-villege",
  peloponnese: "2024_08_Peloponnese",
  molaoiCastle: "2024_08_Molaoi-Castle-mp4-image",
  temple: "2024_08_temple-architecture-from-ancient-greek-civilization-1-1024x574",
  mystras: "2024_08_Mystras-Chapel",
  monemvasia: "2024_06_Beauty-Of-Monemvasia",
  gythio: "2024_08_Gythio-2",
  maniVillages: "2024_08_Mani-Villages",
  kastania: "2024_08_Kastania-Caves",
  elafonisos: "2024_08_Elafonisos-1",
  wine: "2024_06_still-life-with-glass-wine-distillery-old-wooden-table-with-bunches-grapes-1-1",
  table: "2024_06_top-view-people-having-feast-first-day-passover-seder",
  herbs: "2024_06_HERBS-GREEN-HERBS",
  shepherd: "2024_06_female-shepherd-flock-sheep-lawn-1",
  coast: "2024_06_high-angle-view-rocky-coast-1",
  halkidiki: "2024_06_outdoors-halkidiki-720x480-1",
  pottery: "logo",
  diamond: "2024_08_A-Diamond-in-the-Rough-1",
} as const;
