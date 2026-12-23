"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { productCategories, products, type ProductCategory } from "@/data/products";

export default function ProductsPage() {
  const [category, setCategory] = useState<"all" | ProductCategory>("all");
  const visible = category === "all" ? products : products.filter((product) => product.category === category);

  return (
    <>
      <section className="relative isolate min-h-[420px] overflow-hidden bg-[#102D49] px-5 py-20 text-white lg:px-8">
        <Image src="/images/hero/products-banner.jpg" alt="Concrete hollow blocks in a manufacturing yard" fill priority sizes="100vw" className="z-0 object-cover object-center"/>
        <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(11,32,53,.94),rgba(16,45,73,.72)_58%,rgba(16,45,73,.35))]" />
        <div className="relative z-20 mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-[0.22em] text-slate-300">Product catalogue</p><h1 className="mt-4 text-5xl font-bold">Concrete construction products</h1><p className="mt-5 max-w-2xl text-lg text-slate-200">Explore Mastercrete&apos;s complete range of blocks, pavers and road kerbs.</p></div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex flex-wrap gap-2" aria-label="Product filters">
          {productCategories.map((item) => <button key={item.value} onClick={() => setCategory(item.value)} className={`border px-4 py-3 text-sm font-bold ${category === item.value ? "border-[#102D49] bg-[#102D49] text-white" : "border-slate-300 text-[#102D49]"}`}>{item.label}</button>)}
        </div>
        <p className="mt-8 text-sm text-[#66696C]" aria-live="polite">{visible.length} products displayed</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <article key={product.slug} className="border border-slate-200 bg-white">
              <div className="relative h-64 bg-[#E9EDF0]"><Image src={product.image} alt={`${product.name} — ${product.dimensions}`} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain p-6"/></div>
              <div className="p-6"><p className="text-xs font-bold uppercase tracking-wider text-[#66696C]">{product.categoryLabel}</p><h2 className="mt-2 text-xl font-bold text-[#102D49]">{product.name}</h2><p className="mt-3 font-semibold">{product.dimensions}</p>{product.productionMethod && <p className="mt-1 text-sm text-[#66696C]">{product.productionMethod}</p>}<p className="mt-4 text-sm leading-6 text-[#66696C]">{product.description}</p><Link href={`/products/${product.slug}`} className="mt-5 inline-block font-bold text-[#102D49]">View details →</Link></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
