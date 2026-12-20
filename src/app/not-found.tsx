import Link from "next/link";
export default function NotFound(){return <section className="grid min-h-[60vh] place-items-center px-5 text-center"><div><p className="section-kicker">404</p><h1 className="mt-3 text-5xl font-bold text-[#102D49]">Page not found</h1><Link href="/" className="mt-8 inline-block bg-[#102D49] px-6 py-4 font-bold text-white">Return home</Link></div></section>}
