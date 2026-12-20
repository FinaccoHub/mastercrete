"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/250785620815"
      target="_blank"
      rel="noreferrer"
      aria-label="Contact Mastercrete on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#102D49] text-white shadow-lg ring-4 ring-white"
    >
      <MessageCircle size={26} />
    </a>
  );
}
