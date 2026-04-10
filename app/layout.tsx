import type { Metadata } from "next";
import { Cormorant_Garamond, Lora, DM_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant'
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-lora'
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-mono'
});

export const metadata: Metadata = {
  title: "Solchemi — Shahpur Jat",
  description: "Where soul meets alchemy. A calm space. Good coffee. No rush.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lora.variable} ${dmMono.variable} scroll-smooth`}>
      <body className="min-h-full flex flex-col relative antialiased bg-cream text-ink">
        <CustomCursor />
        {/* Grain Overlay */}
        <div
          className="fixed inset-0 pointer-events-none z-[100]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            opacity: 0.035,
            animation: 'grain 8s steps(10) infinite',
          }}
        />
        {children}
      </body>
    </html>
  );
}
