import type { MetadataRoute } from "next";
import { products } from "@/data/products";
export default function sitemap(): MetadataRoute.Sitemap {
  const base="https://www.mastercrete.example";
  const lastModified = new Date("2026-01-01");
  const routes=["","/about","/about/team","/services","/products","/projects-partners","/updates","/contact","/request-quote"].map((route)=>({url:`${base}${route}`,lastModified}));
  return [...routes,...products.map((p)=>({url:`${base}/products/${p.slug}`,lastModified}))];
}
