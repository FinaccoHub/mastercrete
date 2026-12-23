import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0B2035] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div><div className="relative h-20 w-72 max-w-full"><Image src="/images/branding/mastercrete-logo.png" alt="Mastercrete Ltd" fill sizes="288px" className="object-contain object-left"/></div><p className="mt-4 text-sm leading-7 text-slate-300">Mastering Strength, Building the Future.</p></div>
        <div><h3 className="font-bold">Explore</h3><div className="mt-4 grid gap-3 text-sm text-slate-300"><Link href="/about">About Us</Link><Link href="/services">Services</Link><Link href="/products">Products</Link><Link href="/updates">Updates</Link></div></div>
        <div><h3 className="font-bold">Contact</h3><div className="mt-4 grid gap-4 text-sm text-slate-300"><p className="flex gap-3"><MapPin size={18}/>KG 682 St, Kimihurura, Kigali, Rwanda</p><p className="flex gap-3"><Phone size={18}/><span>+250 785 620 815<br/>+250 788 570 096</span></p><p className="flex gap-3"><Mail size={18}/><a href="mailto:info@mastercretecom.com">info@mastercretecom.com</a></p></div></div>
        <div><h3 className="font-bold">Business enquiry</h3><p className="mt-4 text-sm leading-7 text-slate-300">Discuss your concrete manufacturing and supply requirements with our team.</p><Link href="/contact" className="mt-5 inline-block border border-white px-5 py-3 text-sm font-bold">Contact Us</Link></div>
      </div>
      <div className="border-t border-white/10 text-center text-xs text-slate-400 py-5">© 2026 Mastercrete Ltd. All rights reserved.</div>
    </footer>
  );
}
