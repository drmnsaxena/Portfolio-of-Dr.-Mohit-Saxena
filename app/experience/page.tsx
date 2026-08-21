import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { career } from "@/lib/content";

export const metadata: Metadata = { title: "Experience", description: "Dr. Mohit Saxena’s career across clinical medicine, healthcare consulting, analytics, and R&D leadership.", alternates: { canonical: "/experience" } };

export default function ExperiencePage() {
  return <>
    <PageHero eyebrow="Experience" title="From clinical practice to enterprise transformation." intro="A career spanning medicine, healthcare consulting, research, analytics, and multidisciplinary portfolio leadership." aside={<a className="button button-secondary" href="/resume.pdf" download>Download sanitized résumé</a>} />
    <section className="section"><div className="shell timeline">{career.map((entry) => <article className="timeline-item" key={entry.id}><div className="timeline-period">{entry.period}</div><div className="timeline-content"><h3>{entry.organization}</h3><p className="timeline-role">{entry.role}</p><p className="timeline-summary">{entry.summary}</p><ul className="inline-list">{entry.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div></article>)}</div></section>
    <section className="section-tight"><div className="shell split"><div><p className="eyebrow">Education</p><h2>Clinical depth. Business discipline. Analytical leadership.</h2></div><div className="prose"><p><strong>Senior Management Programme in Business Analytics</strong><br />Indian Institute of Management Calcutta · 2021</p><p><strong>PGDM / MBA (Executive)</strong><br />Institute of Management Technology, Ghaziabad · 2009</p><p><strong>MBBS</strong><br />Kasturba Medical College, Manipal, MAHE · 2001</p></div></div></section>
  </>;
}
