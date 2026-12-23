import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Factory, HardHat, ShieldCheck } from "lucide-react";

const products = [
  ["Concrete Hollow Blocks", "Efficient masonry solutions for dependable construction.", "/images/products/hollow-blocks/hollow-concrete-block.jpg", "/products"],
  ["Concrete Solid Blocks", "Robust blocks for strong and durable structures.", "/images/products/solid-blocks/solid-concrete-block.jpg", "/products"],
  ["Interlocking Pavers", "Practical paving units for paved surfaces.", "/images/pavers/gallery/14-paver-reference.jpg", "/products"],
  ["Road Kerbs", "Concrete edging solutions for infrastructure work.", "/images/products/road-kerbs/manual-road-kerb.jpg", "/products"],
] as const;

export default function Home() {
  return (
    <>
      <section className="relative grid min-h-[680px] items-center overflow-hidden bg-[#102D49] bg-[url('/images/hero/homepage-hero.png')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,32,53,.97)_0%,rgba(16,45,73,.82)_56%,rgba(16,45,73,.38)_100%)]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 lg:px-8">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.28em] text-slate-300">Concrete manufacturing in Rwanda</p>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] text-white md:text-7xl">Mastering Strength, Building the Future.</h1>
          <p className="mt-5 max-w-3xl text-xl font-semibold text-white">Quality Concrete Products for Stronger Construction and Lasting Infrastructure.</p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">MASTERCRETE LTD manufactures concrete construction products designed to support building, paving, and infrastructure development. We focus on practical concrete solutions for construction professionals, businesses, institutions, and individual customers.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/products" className="bg-white px-6 py-4 text-sm font-bold text-[#102D49]">Explore Our Products <ArrowRight className="ml-2 inline" size={18}/></Link>
            <Link href="/request-quote" className="border border-white px-6 py-4 text-sm font-bold text-white">Request a Quote</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 lg:px-8">
        <div className="grid min-h-[420px] place-items-center bg-[#E9EDF0] text-[#102D49]">
          <Factory size={96} strokeWidth={1}/>
          <span className="sr-only">Mastercrete manufacturing placeholder</span>
        </div>
        <div className="flex flex-col justify-center">
          <p className="section-kicker">About Mastercrete</p>
          <h2 className="section-title">Building Strength Through Quality Concrete Products</h2>
          <p className="mt-6 text-lg leading-8 text-[#66696C]">MASTERCRETE LTD provides concrete products for construction and infrastructure applications. Our product range includes concrete blocks, interlocking pavers, and road kerbs, serving requirements in building construction, outdoor paving, and road infrastructure.</p>
          <Link href="/about" className="mt-8 inline-flex w-fit items-center gap-2 font-bold text-[#102D49]">Discover More <ArrowRight size={18}/></Link>
        </div>
      </section>

      <section className="bg-[#E9EDF0] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="section-kicker">Our catalogue</p><h2 className="section-title">Explore Our Products</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {products.map(([title, copy, image], index) => (
              <Link href="/products" key={title} className="group overflow-hidden border border-slate-200 bg-white">
                <div className="relative h-52 overflow-hidden bg-[#E9EDF0]">
                  <Image src={image} alt={title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                </div>
                <div className="p-6">
                  <span className="block text-xs font-bold text-[#66696C]">0{index + 1}</span>
                  <h3 className="mt-3 text-xl font-bold text-[#102D49]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#66696C]">{copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]"><div><p className="section-kicker">Why Mastercrete</p><h2 className="section-title">Built around strength and reliability</h2></div>
          <div className="grid gap-8 sm:grid-cols-2">
            {[
              { label: "Strength and Durability", Icon: ShieldCheck },
              { label: "Quality Products", Icon: CheckCircle2 },
              { label: "Engineered Excellence", Icon: HardHat },
              { label: "Trust and Reliability", Icon: Factory },
            ].map(({ label, Icon }) => (
              <div key={label} className="border-l-2 border-[#102D49] pl-5"><Icon size={28} className="text-[#102D49]"/><h3 className="mt-4 font-bold text-[#102D49]">{label}</h3></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E9EDF0] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="grid min-h-96 place-items-center bg-[#102D49] text-white"><Factory size={96} strokeWidth={1}/><span className="sr-only">Manufacturing operations</span></div>
          <div className="flex flex-col justify-center"><p className="section-kicker">Manufacturing and production</p><h2 className="section-title">From Concrete Production to Construction Solutions</h2><p className="mt-6 leading-8 text-[#66696C]">Concrete product preparation and manufacturing activities are central to MASTERCRETE LTD&apos;s offering. Verified factory photographs and process information can be added when supplied, without presenting unconfirmed equipment or procedures as fact.</p></div>
        </div>
      </section>

      <section className="bg-[#102D49] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center lg:px-8">
          <div><p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-300">Start a conversation</p><h2 className="mt-3 text-4xl font-bold">Let&apos;s Build Something Strong Together.</h2><p className="mt-4 max-w-2xl text-slate-300">Whether you are planning a construction project, sourcing concrete products, or seeking a reliable manufacturing partner, MASTERCRETE LTD welcomes your enquiry.</p></div>
          <div className="flex shrink-0 gap-3"><Link href="/request-quote" className="bg-white px-6 py-4 text-sm font-bold text-[#102D49]">Request a Quote</Link><Link href="/contact" className="border border-white px-6 py-4 text-sm font-bold text-white">Contact Us</Link></div>
        </div>
      </section>
    </>
  );
}
