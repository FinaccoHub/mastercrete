import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
      <div className="relative min-h-[460px] bg-[#E9EDF0]"><Image src={product.image} alt={`${product.name} — ${product.dimensions}`} fill className="object-contain p-8"/></div>
      <div><p className="section-kicker">{product.categoryLabel}</p><h1 className="mt-4 text-5xl font-bold text-[#102D49]">{product.name}</h1><dl className="mt-8 grid gap-4 border-y border-slate-200 py-6"><div><dt className="text-sm text-[#66696C]">Dimensions</dt><dd className="mt-1 text-xl font-bold">{product.dimensions}</dd></div>{product.productionMethod && <div><dt className="text-sm text-[#66696C]">Production method</dt><dd className="mt-1 font-bold">{product.productionMethod}</dd></div>}</dl><p className="mt-6 leading-7 text-[#66696C]">{product.description}</p><Link href={`/request-quote?product=${encodeURIComponent(product.slug)}&dimensions=${encodeURIComponent(product.dimensions)}`} className="mt-8 inline-block bg-[#102D49] px-6 py-4 font-bold text-white">Request a Quote for This Product</Link></div>
    </section>
  );
}
