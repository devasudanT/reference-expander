import type { Metadata } from "next";
import { Geist, Geist_Mono, Tiro_Tamil } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const tiroTamil = Tiro_Tamil({
  variable: "--font-tiro-tamil",
  subsets: ["tamil"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Bible Verse Reference Expander",
  description: "Transform abbreviated Tamil Bible references into their full, meaningful names with intelligent parsing",
  keywords: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "React", "Bible", "Tamil"],
  authors: [{ name: "devasudan" }],
  openGraph: {
    title: "Bible Verse Reference Expander",
    description: "Transform abbreviated Tamil Bible references into their full, meaningful names with intelligent parsing",
    siteName: "Bible Verse Reference Expander",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bible Verse Reference Expander",
    description: "Transform abbreviated Tamil Bible references into their full, meaningful names with intelligent parsing",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${tiroTamil.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
