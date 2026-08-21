import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ThemeScript } from "@/components/theme-script";
import { site } from "@/lib/content";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: `${site.name} | Analytics, AI & R&D Leader`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", url: site.domain, siteName: site.name, title: `${site.name} | Analytics, AI & R&D Leader`, description: site.description, images: [{ url: "/og.png", width: 1732, height: 909, alt: "Dr. Mohit Saxena — Strategy, Science, Analytics, Responsible AI" }] },
  twitter: { card: "summary_large_image", title: `${site.name} | Analytics, AI & R&D Leader`, description: site.description, images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    honorificPrefix: "Dr.",
    jobTitle: site.brandTitle,
    url: site.domain,
    sameAs: [site.linkedin],
    alumniOf: ["Kasturba Medical College, Manipal", "Institute of Management Technology, Ghaziabad", "Indian Institute of Management Calcutta"],
    knowsAbout: ["Healthcare analytics", "Responsible AI", "R&D transformation", "Consumer health", "Pharmaceuticals", "Medical devices"],
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${newsreader.variable}`}>
      <head><ThemeScript /></head>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </body>
    </html>
  );
}
