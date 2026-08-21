import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { frameworks } from "@/lib/content";

export const metadata: Metadata = { title: "Frameworks", description: "Working frameworks for evidence, responsible AI, and scalable healthcare capability.", alternates: { canonical: "/frameworks" } };

export default function FrameworksPage() {
  return <>
    <PageHero eyebrow="Working frameworks" title="Simple structures for difficult questions." intro="These discussion lenses make complex transformation work easier to frame. They are not presented as client deliverables or proprietary claims." />
    <section className="section"><div className="shell case-list">{frameworks.map((item) => <article className="framework-card" key={item.id}><p className="eyebrow">Discussion framework</p><h2>{item.title}</h2><p>{item.description}</p><div className="framework-stages">{item.stages.map((stage, index) => <span key={stage}>0{index + 1} · {stage}</span>)}</div></article>)}</div></section>
  </>;
}
