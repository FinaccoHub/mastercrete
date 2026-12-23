"use client";

import {
  Award,
  Handshake,
  HeartHandshake,
  Leaf,
  Lightbulb,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { coreValues } from "@/data/core-values";

const icons: Record<(typeof coreValues)[number]["icon"], LucideIcon> = {
  quality: Award,
  integrity: ShieldCheck,
  innovation: Lightbulb,
  reliability: Handshake,
  sustainability: Leaf,
  customer: HeartHandshake,
};

export function CoreValuesSection() {
  return (
    <section className="bg-white px-5 py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="border-b border-slate-200 pb-10"
        >
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#66696C]">Our Guiding Principles</p>
          <h2 className="mt-3 whitespace-nowrap text-4xl font-bold leading-none text-[#102D49] md:text-5xl">Our Core Values</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#66696C]">The principles that guide our operations, shape our relationships and drive our commitment to excellence.</p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, index) => {
            const Icon = icons[value.icon];
            return (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group min-h-64 border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#102D49] hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <Icon size={34} strokeWidth={1.6} className="text-[#102D49] transition-transform duration-300 group-hover:scale-105" />
                  <span className="text-sm font-bold text-slate-400">{value.number}</span>
                </div>
                <h3 className="mt-12 min-h-14 flex items-end text-lg font-bold leading-tight text-[#102D49] xl:text-xl">{value.title}</h3>
                <p className="mt-4 leading-7 text-[#66696C]">{value.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
