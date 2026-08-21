import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = { title: "Impact", description: "Anonymized leadership and transformation stories across healthcare strategy, R&D operations, and responsible AI.", alternates: { canonical: "/impact" } };

export default function ImpactPage() {
  return <>
    <PageHero eyebrow="Selected impact" title="Building clarity, capability, and trust at scale." intro="These anonymized stories describe the leadership approach and operating outcomes without exposing client identities, confidential financials, or proprietary details." />
    <section className="section"><div className="shell case-list">{caseStudies.map((item) => <article className="case-card" key={item.id}><div><p className="eyebrow">{item.eyebrow}</p><h2>{item.title}</h2><div className="tag-cloud" style={{ marginTop: 28 }}>{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div><div className="case-details"><div><strong>Challenge</strong><p>{item.challenge}</p></div><div><strong>Approach</strong><p>{item.approach}</p></div><div><strong>Impact</strong><p>{item.impact}</p></div></div></article>)}</div></section>
  </>;
}
