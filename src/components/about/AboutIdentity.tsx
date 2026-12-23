"use client";

import { motion } from "framer-motion";

export function AboutIdentity() {
  return (
    <section className="bg-white px-5 py-24 lg:px-8 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-7xl"
      >
        <div className="grid items-end gap-5">
          <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.24em] text-[#102D49]">
            <span className="h-px w-12 shrink-0 bg-[#102D49]" />
            Our Corporate Identity
          </p>
          <h1 className="text-4xl font-bold leading-[1.08] text-[#102D49] md:text-5xl xl:text-6xl">
            <span>Driven by Purpose.</span>{" "}
            <span>Guided by Values.</span>{" "}
            <span className="text-[#66696C]">Focused on the Future.</span>
          </h1>
        </div>
        <div className="mt-10 grid items-center gap-8 border-t border-slate-200 pt-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <p className="max-w-3xl text-lg leading-8 text-[#66696C]">
            At MasterCrete Ltd, our purpose, aspirations and guiding principles shape our commitment to delivering quality construction materials, building trusted relationships and contributing to stronger infrastructure and better communities.
          </p>
          <div className="flex items-stretch justify-start lg:justify-end">
            {[
              ["01", "Purpose", "Mission"],
              ["02", "Aspiration", "Vision"],
              ["03", "Principles", "Values"],
            ].map(([number, label, name]) => (
              <div key={name} className="min-w-[112px] border-l border-slate-300 px-4 py-2 text-center">
                <span className="block text-xs font-bold text-[#66696C]">{number}</span>
                <strong className="mt-2 block text-sm text-[#102D49]">{name}</strong>
                <small className="mt-1 block text-xs text-[#66696C]">{label}</small>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
