import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { paverBanners, paverGallery, products } from "@/data/products";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

async function ProductDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  if (product.category === "pavers") {
    return (
      <section className="pb-20">
        <div className="relative isolate min-h-[480px] overflow-hidden bg-[#102D49]">
          <div className="absolute inset-0 grid grid-cols-2 lg:grid-cols-4">
            {paverBanners.map((banner) => (
              <div key={banner.src} className="relative min-h-[240px] lg:min-h-[480px]">
                <Image src={banner.src} alt={banner.title} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,32,53,.92),rgba(16,45,73,.68)_58%,rgba(16,45,73,.48))]" />
          <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl items-end px-5 pb-12 lg:px-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-slate-300">Interlocking Pavers</p>
              <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">{product.name}</h1>
              <p className="mt-4 text-lg text-slate-200">{product.dimensions}</p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 pt-12 lg:px-8">
          <div className="grid gap-8 border-b border-slate-200 pb-12 lg:grid-cols-[1fr_320px]">
            <div>
              <p className="section-kicker">Shape, color &amp; application gallery</p>
              <h2 className="mt-3 text-3xl font-bold text-[#102D49]">Explore the paver range</h2>
            </div>
            <p className="text-sm leading-7 text-[#66696C]">Photographs show representative shapes, colors and installed/production contexts. Exact dimensions and suitability should be confirmed before specification or installation.</p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {paverGallery.map((item) => (
              <article key={item.src} className="group overflow-hidden border border-slate-200 bg-white">
                <div className="relative h-72 bg-[#E9EDF0]">
                  <Image src={item.src} alt={item.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#102D49]">{item.title.replace(" reference", "")}</h3>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-14 grid items-center gap-6 border-t border-slate-200 pt-10 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-3xl font-bold text-[#102D49]">{product.name}</h2>
              <p className="mt-2 text-lg font-semibold text-[#66696C]">{product.dimensions}</p>
            </div>
            <Link href={`/request-quote?product=${encodeURIComponent(product.slug)}&dimensions=${encodeURIComponent(product.dimensions)}`} className="inline-block bg-[#102D49] px-6 py-4 text-center font-bold text-white">Request a Quote</Link>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
      <div className="relative min-h-[460px] bg-[#E9EDF0]"><Image src={product.image} alt={`${product.name} — ${product.dimensions}`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-8"/></div>
      <div><p className="section-kicker">{product.categoryLabel}</p><h1 className="mt-4 text-5xl font-bold text-[#102D49]">{product.name}</h1><dl className="mt-8 grid gap-4 border-y border-slate-200 py-6"><div><dt className="text-sm text-[#66696C]">Dimensions</dt><dd className="mt-1 text-xl font-bold">{product.dimensions}</dd></div>{product.productionMethod && <div><dt className="text-sm text-[#66696C]">Production method</dt><dd className="mt-1 font-bold">{product.productionMethod}</dd></div>}</dl><p className="mt-6 leading-7 text-[#66696C]">{product.description}</p><Link href={`/request-quote?product=${encodeURIComponent(product.slug)}&dimensions=${encodeURIComponent(product.dimensions)}`} className="mt-8 inline-block bg-[#102D49] px-6 py-4 font-bold text-white">Request a Quote for This Product</Link></div>
    </section>
  );
}

export default function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<section className="grid min-h-[60vh] place-items-center text-[#66696C]">Loading product...</section>}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
