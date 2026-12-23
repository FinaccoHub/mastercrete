import type { Metadata } from "next";
import Link from "next/link";
import { AboutIdentity } from "@/components/about/AboutIdentity";
import { CoreValuesSection } from "@/components/about/CoreValuesSection";
import { MissionSection, VisionSection } from "@/components/about/MissionVision";

export const metadata: Metadata = {
  title: "Mission, Vision & Core Values",
  description: "Discover MasterCrete Ltd's purpose, future aspirations and guiding corporate values.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#0B2035] px-5 py-14 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-300">About MasterCrete</p>
          <p className="hidden text-sm text-slate-300 md:block">Strong Foundations. Clear Purpose. Lasting Values.</p>
        </div>
      </section>
      <AboutIdentity />
      <MissionSection />
      <VisionSection />
      <CoreValuesSection />
      <section className="bg-[#102D49] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-300">Work with MasterCrete</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Build with purpose. Move with confidence.</h2>
          </div>
          <Link href="/request-quote" className="shrink-0 bg-white px-6 py-4 text-sm font-bold text-[#102D49]">Request a Quote</Link>
        </div>
      </section>
    </>
  );
}
