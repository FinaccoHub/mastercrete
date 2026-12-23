export type ProductCategory = "hollow-blocks" | "solid-blocks" | "pavers" | "kerbs";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  dimensions: string;
  productionMethod?: string;
  description: string;
  image: string;
  gallery?: string[];
};

export const paverBanners = [
  { src: "/images/pavers/banners/02-production-pavers.jpg", title: "Paver production" },
  { src: "/images/pavers/banners/03-paver-range.jpg", title: "Paver range" },
  { src: "/images/pavers/banners/04-paver-profile.jpg", title: "Paver profiles" },
  { src: "/images/pavers/banners/09-paver-production.jpg", title: "Paver manufacturing" },
];

export const paverGallery = [
  { src: "/images/pavers/gallery/01-paver-reference.jpg", title: "Interlocking grass paver reference", use: "Potential use: landscaping and permeable areas — confirm suitability." },
  { src: "/images/pavers/gallery/07-paver-reference.jpg", title: "Geometric paver pattern reference", use: "Potential use: pathways and landscaped surfaces." },
  { src: "/images/pavers/gallery/08-paver-reference.jpg", title: "Tri-color paver layout reference", use: "Potential use: patterned paving areas." },
  { src: "/images/pavers/gallery/10-paver-reference.jpg", title: "Curved interlock reference", use: "Potential use: decorative paving layouts." },
  { src: "/images/pavers/gallery/11-paver-reference.jpg", title: "Curved neutral paver reference", use: "Potential use: walkways and courtyards." },
  { src: "/images/pavers/gallery/12-paver-reference.jpg", title: "Salmon/neutral paver reference", use: "Potential use: patterned outdoor areas." },
  { src: "/images/pavers/gallery/13-paver-reference.jpg", title: "Three-piece geometric reference", use: "Potential use: landscape paving layouts." },
  { src: "/images/pavers/gallery/14-paver-reference.jpg", title: "Woven-pattern paver reference", use: "Potential use: decorative paving surfaces." },
  { src: "/images/pavers/gallery/15-paver-reference.jpg", title: "Alternating color reference", use: "Potential use: mixed-color paving layouts." },
  { src: "/images/pavers/gallery/17-paver-reference.jpg", title: "Diamond shape/color reference", use: "Potential use: accents and patterned paving." },
  { src: "/images/pavers/gallery/20-paver-reference.jpg", title: "Diamond neutral paver reference", use: "Potential use: accent or patterned paving." },
  { src: "/images/pavers/gallery/21-paver-reference.jpg", title: "Mix-and-match paver reference", use: "Potential use: custom patterned paving." },
  { src: "/images/pavers/gallery/22-paver-reference.jpg", title: "Multi-color paver reference", use: "Potential use: decorative outdoor paving." },
];

export const products: Product[] = [
  { slug: "hollow-400x200x200", name: "Hollow Concrete Block", category: "hollow-blocks", categoryLabel: "Concrete Hollow Blocks", dimensions: "400 × 200 × 200 mm", description: "A hollow concrete block for durable masonry and efficient construction.", image: "/images/products/hollow-blocks/hollow-concrete-block.jpg" },
  { slug: "hollow-400x150x200", name: "Hollow Concrete Block", category: "hollow-blocks", categoryLabel: "Concrete Hollow Blocks", dimensions: "400 × 150 × 200 mm", description: "A hollow concrete block for versatile wall construction.", image: "/images/products/hollow-blocks/hollow-concrete-block.jpg" },
  { slug: "hollow-400x100x200", name: "Hollow Concrete Block", category: "hollow-blocks", categoryLabel: "Concrete Hollow Blocks", dimensions: "400 × 100 × 200 mm", description: "A slim hollow concrete block for partitions and specialized masonry.", image: "/images/products/hollow-blocks/hollow-concrete-block.jpg" },
  { slug: "solid-400x200x200", name: "Solid Concrete Block", category: "solid-blocks", categoryLabel: "Concrete Solid Blocks", dimensions: "400 × 200 × 200 mm", description: "A solid concrete block for robust, dependable masonry.", image: "/images/products/solid-blocks/solid-concrete-block.jpg" },
  { slug: "solid-400x150x200", name: "Solid Concrete Block", category: "solid-blocks", categoryLabel: "Concrete Solid Blocks", dimensions: "400 × 150 × 200 mm", description: "A solid concrete block for strong load-bearing applications.", image: "/images/products/solid-blocks/solid-concrete-block.jpg" },
  { slug: "solid-400x100x200", name: "Solid Concrete Block", category: "solid-blocks", categoryLabel: "Concrete Solid Blocks", dimensions: "400 × 100 × 200 mm", description: "A compact solid block for adaptable masonry requirements.", image: "/images/products/solid-blocks/solid-concrete-block.jpg" },
  { slug: "paver-200x100x80", name: "Interlocking Paver", category: "pavers", categoryLabel: "Interlocking Pavers", dimensions: "200 × 100 × 80 mm", description: "An interlocking concrete paver for durable paved surfaces.", image: "/images/pavers/gallery/14-paver-reference.jpg", gallery: paverGallery.map((item) => item.src) },
  { slug: "paver-230x110x80", name: "Interlocking Paver", category: "pavers", categoryLabel: "Interlocking Pavers", dimensions: "230 × 110 × 80 mm", description: "A substantial interlocking paver for demanding paved areas.", image: "/images/pavers/gallery/10-paver-reference.jpg", gallery: paverGallery.map((item) => item.src) },
  { slug: "paver-200x100x60", name: "Interlocking Paver", category: "pavers", categoryLabel: "Interlocking Pavers", dimensions: "200 × 100 × 60 mm", description: "A 60 mm interlocking paver for appropriate paving applications.", image: "/images/pavers/gallery/11-paver-reference.jpg", gallery: paverGallery.map((item) => item.src) },
  { slug: "paver-230x110x60", name: "Interlocking Paver", category: "pavers", categoryLabel: "Interlocking Pavers", dimensions: "230 × 110 × 60 mm", description: "A 230 mm format interlocking paver with a 60 mm profile.", image: "/images/pavers/gallery/13-paver-reference.jpg", gallery: paverGallery.map((item) => item.src) },
  { slug: "kerb-machine-80x15x20", name: "Machine-made Road Kerb", category: "kerbs", categoryLabel: "Road Kerbs", dimensions: "80 × 15 × 20 cm", productionMethod: "Machine-made", description: "A machine-made concrete road kerb for consistent infrastructure edging.", image: "/images/products/road-kerbs/kerb-machine-80x15x20.jpg" },
  { slug: "kerb-manual-80x15x20", name: "Manual Road Kerb", category: "kerbs", categoryLabel: "Road Kerbs", dimensions: "80 × 15 × 20 cm", productionMethod: "Manual production", description: "A manually produced concrete road kerb for infrastructure edging.", image: "/images/products/road-kerbs/manual-road-kerb.jpg" },
  { slug: "kerb-manual-60x15x20", name: "Manual Road Kerb", category: "kerbs", categoryLabel: "Road Kerbs", dimensions: "60 × 15 × 20 cm", productionMethod: "Manual production", description: "A manually produced concrete kerb for practical infrastructure use.", image: "/images/products/road-kerbs/manual-road-kerb.jpg" },
  { slug: "kerb-manual-50x15x20", name: "Manual Road Kerb", category: "kerbs", categoryLabel: "Road Kerbs", dimensions: "50 × 15 × 20 cm", productionMethod: "Manual production", description: "A compact manually produced concrete kerb for appropriate edging work.", image: "/images/products/road-kerbs/manual-road-kerb.jpg" },
];

export const productCategories = [
  { value: "all", label: "All Products" },
  { value: "hollow-blocks", label: "Concrete Hollow Blocks" },
  { value: "solid-blocks", label: "Concrete Solid Blocks" },
  { value: "pavers", label: "Interlocking Pavers" },
  { value: "kerbs", label: "Road Kerbs" },
] as const;
