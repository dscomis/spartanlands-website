import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { asset, formatAcres, formatSize, parcelM2, type Parcel } from "@/data/site";

export default function ParcelCard({
  parcel,
  index = 0,
}: {
  parcel: Parcel;
  index?: number;
}) {
  const plate = asset(`card/${parcel.slug}`);
  const photo = parcel.contextPhoto ? asset(parcel.contextPhoto) : "";
  const m2 = parcelM2(parcel);

  return (
    <Link href={`/land/${parcel.slug}`} className="group block">
      <article className="plate h-full transition-colors duration-500 group-hover:border-ochre/50">
        <div className="relative aspect-4/3 overflow-hidden bg-ink-3">
          {(plate || photo) && (
            <img
              src={plate || photo}
              alt={
                plate
                  ? `Survey plate of ${parcel.name}, ${parcel.village}`
                  : `${parcel.village}`
              }
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04] ${
                plate ? "" : "photo-warm"
              }`}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <span className="absolute left-3 top-3 stamp tracking-[0.2em] text-ochre/90">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="absolute right-3 top-3 tag border-ochre/40 text-ochre/90">
            {parcel.areaGroupTitle ?? parcel.village}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-4">
            <h3 className="font-display text-2xl leading-tight text-ivory">
              {parcel.name}
            </h3>
            <p className="stamp mt-1 text-[0.62rem]">
              {parcel.village}
              {parcel.waterfront ? ` · ${parcel.waterfront}` : ""}
            </p>
          </div>
        </div>

        <div className="px-4 pb-4 pt-3">
          <dl className="text-[0.8rem]">
            <div className="flex justify-between border-b border-line py-1.5">
              <dt className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted-2">
                ΚΑΕΚ
              </dt>
              <dd className="font-mono text-ivory/90">{parcel.kaek || "—"}</dd>
            </div>
            <div className="flex justify-between border-b border-line py-1.5">
              <dt className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted-2">
                Area
              </dt>
              <dd className="text-ivory/90">{formatSize(parcel)}</dd>
            </div>
            <div className="flex justify-between py-1.5">
              <dt className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted-2">
                Acres
              </dt>
              <dd className="text-ivory/90">{formatAcres(m2)}</dd>
            </div>
          </dl>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="link-arrow">
              Walk this parcel <ArrowUpRight size={13} />
            </span>
            {!parcel.verified && (
              <span className="stamp text-[0.58rem] text-terracotta/90">
                number to check
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}