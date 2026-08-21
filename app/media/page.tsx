import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { mediaItems } from "@/lib/content";

export const metadata: Metadata = { title: "Media & Research", description: "Selected research, white papers, and knowledge partnerships by Dr. Mohit Saxena.", alternates: { canonical: "/media" } };

export default function MediaPage() {
  return <>
    <PageHero eyebrow="Media & research" title="Evidence, inquiry, and public knowledge." intro="A selected record of research and knowledge partnerships spanning healthcare markets, pharmaceutical exports, service quality, and clinical inquiry." />
    <section className="section"><div className="shell publication-list">{mediaItems.map((item) => <article className="publication" key={item.id}><div className="publication-year">{item.year}</div><div><p className="eyebrow">{item.type}</p><h3>{item.title}</h3></div><p className="publication-context">{item.context}</p></article>)}</div></section>
  </>;
}
