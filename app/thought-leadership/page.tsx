import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { articles, site } from "@/lib/content";

export const metadata: Metadata = { title: "Thought Leadership", description: "Perspectives on the future of R&D, responsible AI, scientific intelligence, and leadership.", alternates: { canonical: "/thought-leadership" } };

export default function ThoughtLeadershipPage() {
  return <>
    <PageHero eyebrow="Ideas" title="Perspectives for a more intelligent R&D enterprise." intro="Short points of view on responsible AI, scientific knowledge, healthcare analytics, and the leadership required to turn emerging capability into durable value." />
    <section className="section"><div className="shell article-grid">{articles.map((article) => <article className="article-card" key={article.id}><p className="eyebrow">{article.topic}</p><h3>{article.title}</h3><p>{article.summary}</p></article>)}</div></section>
    <section className="section-tight"><div className="shell cta-band"><h2>Follow the ongoing conversation on LinkedIn.</h2><a className="button" href={site.linkedin} target="_blank" rel="noreferrer">Visit LinkedIn</a></div></section>
  </>;
}
