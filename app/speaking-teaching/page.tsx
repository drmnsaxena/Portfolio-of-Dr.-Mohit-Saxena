import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { speakingTopics } from "@/lib/content";

export const metadata: Metadata = { title: "Speaking & Teaching", description: "Invite Dr. Mohit Saxena to speak or teach on responsible AI, scientific intelligence, and future-ready healthcare teams.", alternates: { canonical: "/speaking-teaching" } };

export default function SpeakingPage() {
  return <>
    <PageHero eyebrow="Speaking & teaching" title="Practical ideas for leaders building the future of healthcare." intro="Sessions are shaped for executive teams, industry forums, universities, and capability academies—grounded in applied experience rather than technology theater." />
    <section className="section"><div className="shell cards-3">{speakingTopics.map((topic, index) => <article className="editorial-card" key={topic.id}><span className="number">0{index + 1} · {topic.audience}</span><h3>{topic.title}</h3><p>{topic.summary}</p></article>)}</div></section>
    <section className="section-tight"><div className="shell split"><div><p className="eyebrow">Formats</p><h2>Designed around the audience and the decision.</h2></div><div className="tag-cloud"><span className="tag">Executive keynote</span><span className="tag">Leadership roundtable</span><span className="tag">Guest lecture</span><span className="tag">Applied workshop</span><span className="tag">Mentoring conversation</span><span className="tag">Panel discussion</span></div></div></section>
    <section className="section-tight"><div className="shell cta-band"><h2>Planning a leadership forum, classroom session, or industry conversation?</h2><Link className="button" href="/contact">Discuss an invitation</Link></div></section>
  </>;
}
