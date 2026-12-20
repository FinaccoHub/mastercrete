"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us", children: [{ href: "/about", label: "About Mastercrete" }, { href: "/about/team", label: "Our Team" }] },
  { href: "/services", label: "Services", children: [{ href: "/services", label: "Services" }, { href: "/products", label: "Products" }] },
  { href: "/projects-partners", label: "Projects & Partners" },
  { href: "/updates", label: "Updates" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#102D49]/95 text-white backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="relative block h-14 w-[270px]" aria-label="Mastercrete home">
          <Image src="/images/branding/mastercrete-logo.png" alt="Mastercrete Ltd" fill sizes="270px" className="object-contain object-left" priority />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {nav.map((item) => (
            <div key={item.href} className="relative" onMouseEnter={() => item.children && setDropdown(item.label)} onMouseLeave={() => setDropdown(null)}>
              <Link href={item.href} className={`flex h-20 items-center gap-1 px-3 text-sm font-semibold ${pathname === item.href || (item.children && pathname.startsWith(item.href)) ? "text-[#E9EDF0]" : "text-white/85"} hover:text-white`}>
                {item.label}{item.children && <ChevronDown size={14} />}
              </Link>
              {item.children && dropdown === item.label && (
                <div className="absolute left-0 top-20 w-56 bg-white py-2 text-[#102D49] shadow-xl">
                  {item.children.map((child) => <Link key={child.href} href={child.href} className="block px-5 py-3 text-sm font-semibold hover:bg-[#E9EDF0]">{child.label}</Link>)}
                </div>
              )}
            </div>
          ))}
          <Link href="/request-quote" className="ml-3 bg-white px-5 py-3 text-sm font-bold text-[#102D49]">Request a Quote</Link>
        </nav>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-[#102D49] px-5 pb-6 lg:hidden" aria-label="Mobile navigation">
          {nav.map((item) => (
            <div key={item.href}>
              <Link href={item.href} className="block border-b border-white/10 py-4 font-semibold" onClick={() => setOpen(false)}>{item.label}</Link>
              {item.children?.map((child) => <Link key={child.href} href={child.href} className="block py-3 pl-5 text-sm text-slate-300" onClick={() => setOpen(false)}>{child.label}</Link>)}
            </div>
          ))}
          <Link href="/request-quote" className="mt-5 block bg-white px-5 py-3 text-center font-bold text-[#102D49]" onClick={() => setOpen(false)}>Request a Quote</Link>
        </nav>
      )}
    </header>
  );
}
