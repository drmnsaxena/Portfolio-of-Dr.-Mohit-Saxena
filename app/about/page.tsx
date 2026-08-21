import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { expertise, leadershipPrinciples } from "@/lib/content";

export const metadata: Metadata = { title: "About", description: "The physician-to-strategy journey behind Dr. Mohit Saxena’s work in analytics, AI, and R&D transformation.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return <>
    <PageHero eyebrow="About" title="A career built across disciplines—and connected by curiosity." intro="Medicine taught Dr. Saxena to listen closely. Consulting taught him to structure ambiguity. Enterprise leadership taught him that lasting transformation depends on people, operating discipline, and trust." />
    <section className="section"><div className="shell split"><div><p className="eyebrow">The through line</p><p className="statement">Better decisions begin with a better understanding of people, evidence, and context.</p></div><div className="prose"><p>Dr. Mohit Saxena began his professional journey as a physician in India and the United Kingdom. That clinical foundation continues to shape how he approaches strategy: understand the human reality, respect the evidence, and avoid simplifying the problem too early.</p><p>Across more than two decades, he has worked in healthcare consulting, business research, analytics, primary research, knowledge management, and R&D operations. His experience spans consumer health, pharmaceuticals, and medical devices across the United States, Europe, the Middle East, Africa, APAC, and India.</p><p>Today, his work focuses on building research and analytics organizations that can convert evidence into insight, use AI responsibly, and develop people into confident owners of higher-value decisions.</p></div></div></section>
    <section className="section-tight"><div className="shell"><div className="cards-3">{leadershipPrinciples.map((item, i) => <div className="editorial-card" key={item.title}><span className="number">0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></div></section>
    <section className="section"><div className="shell split"><div><p className="eyebrow">Expertise</p><h2>A broad healthcare lens, applied with depth.</h2></div><div className="tag-cloud">{expertise.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div></section>
    <section className="section-tight"><div className="shell cta-band"><h2>Explore the career journey and the work it has shaped.</h2><Link className="button" href="/experience">View experience <ArrowRight size={17} aria-hidden /></Link></div></section>
  </>;
}
