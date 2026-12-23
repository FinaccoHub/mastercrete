import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { MotionProvider } from "@/components/shared/MotionProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: { default: "Mastercrete Ltd | Concrete Manufacturing in Rwanda", template: "%s | Mastercrete Ltd" },
  description: "Mastercrete Ltd manufactures concrete blocks, interlocking pavers and road kerbs in Rwanda.",
  icons: { icon: "/images/branding/mastercrete-logo.png" },
  openGraph: { title: "Mastercrete Ltd", description: "Mastering Strength, Building the Future.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${montserrat.variable}`}>
      <body>
        <MotionProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
