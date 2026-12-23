export type CoreValue = {
  number: string;
  title: string;
  description: string;
  icon: "quality" | "integrity" | "innovation" | "reliability" | "sustainability" | "customer";
};

export const coreValues: CoreValue[] = [
  { number: "01", title: "QUALITY & EXCELLENCE", description: "We pursue high standards in our products, processes and customer service.", icon: "quality" },
  { number: "02", title: "INTEGRITY", description: "We conduct business honestly, responsibly and professionally.", icon: "integrity" },
  { number: "03", title: "INNOVATION", description: "We embrace modern technology and improved ways of working.", icon: "innovation" },
  { number: "04", title: "RELIABILITY", description: "We strive to deliver consistent quality and dependable service.", icon: "reliability" },
  { number: "05", title: "SUSTAINABILITY", description: "We promote responsible resource use and environmentally conscious operations.", icon: "sustainability" },
  { number: "06", title: "CUSTOMER SATISFACTION", description: "We build lasting relationships by understanding customer needs.", icon: "customer" },
];
