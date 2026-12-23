"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function MissionSection() {
  return (
    <section className="overflow-hidden bg-[#E9EDF0]">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center px-5 py-20 lg:px-12 lg:py-24"
        >
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#66696C]">Our Purpose</p>
          <h2 className="mt-3 text-4xl font-bold text-[#102D49] md:text-5xl">Our Mission</h2>
          <div className="mt-7 h-1 w-16 bg-[#102D49]" />
          <blockquote className="mt-8 max-w-xl text-2xl font-semibold leading-[1.45] text-[#102D49] md:text-3xl">
            &ldquo;To manufacture and supply high-quality, durable and affordable construction materials through innovation, operational excellence and sustainable practices, contributing to stronger infrastructure and better communities.&rdquo;
          </blockquote>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative min-h-[420px] lg:min-h-[620px]"
        >
          <Image src="/images/products/hollow-blocks/hollow-concrete-block.jpg" alt="Concrete hollow block at a manufacturing yard" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2035]/35 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

export function VisionSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#102D49] text-white">
      <div className="absolute inset-y-0 right-0 w-[48%] opacity-20 [background-image:linear-gradient(30deg,transparent_49.5%,rgba(255,255,255,.5)_49.5%,rgba(255,255,255,.5)_50.5%,transparent_50.5%)] [background-size:90px_90px]" />
      <div className="absolute inset-0 -z-10">
        <Image src="/images/hero/homepage-hero.png" alt="Concrete construction materials at an industrial yard" fill sizes="100vw" className="object-cover opacity-25" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="relative mx-auto grid max-w-7xl items-start gap-8 px-5 py-24 lg:grid-cols-[240px_1fr] lg:px-8 lg:py-28"
      >
        <div className="flex items-baseline gap-5 lg:block">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-300">Our Aspiration</p>
          <h2 className="mt-0 whitespace-nowrap text-4xl font-bold lg:mt-3 md:text-5xl">Our Vision</h2>
        </div>
        <blockquote className="border-l border-white/35 pl-7 text-2xl font-semibold leading-[1.35] md:text-3xl md:leading-[1.3] xl:text-4xl">
          &ldquo;To become a leading and trusted construction materials manufacturer and supplier in Africa, recognised for quality, innovation, reliability and sustainable solutions that shape the future of construction.&rdquo;
        </blockquote>
      </motion.div>
    </section>
  );
}
