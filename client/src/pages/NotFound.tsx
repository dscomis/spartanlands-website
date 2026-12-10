import { Link } from "wouter";
import Layout from "@/components/site/Layout";
import Emblem from "@/components/site/Emblem";

export default function NotFound() {
  return (
    <Layout title="Not found · Spartan Lands">
      <section className="container flex min-h-[68vh] flex-col items-center justify-center py-24 text-center">
        <Emblem className="h-20 w-20" />
        <p className="stamp stamp-gold mt-8">Error 404</p>
        <h1 className="display-xl mt-5 max-w-2xl text-ivory">
          This track leads nowhere.
        </h1>
        <p className="lede mt-5 max-w-xl">
          The page you asked for is not here — but the land still is. Start from
          the parcel index or write to us and we will point you at the right
          field.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/land" className="btn">
            The 32 parcels
          </Link>
          <Link href="/" className="btn btn-ghost">
            Back to the beginning
          </Link>
        </div>
      </section>
    </Layout>
  );
}