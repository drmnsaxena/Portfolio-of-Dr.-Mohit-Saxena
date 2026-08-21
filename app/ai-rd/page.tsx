import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "AI & R&D", description: "A responsible, human-centered perspective on AI adoption in scientific research and R&D operations.", alternates: { canonical: "/ai-rd" } };

const principles = [
  ["Start with the decision", "Choose AI opportunities by the quality, speed, or consistency of the decision they can improve—not by novelty."],
  ["Codify the workflow", "Make expert practice visible: inputs, evidence standards, review points, exceptions, and ownership."],
  ["Keep validation human", "Use domain experts to verify scientific meaning, challenge weak outputs, and remain accountable for action."],
  ["Scale reusable capability", "Turn proven use cases into shared skills, governed components, and repeatable operating standards."],
];

export default function AiRdPage() {
  return <>
    <PageHero eyebrow="AI & R&D" title="AI augmented by human intelligence." intro="Responsible AI adoption is not a software rollout. It is an operating-model and capability-building challenge grounded in scientific standards." />
    <section className="section"><div className="shell"><div className="cards-3">{principles.map(([title, text], index) => <div className="editorial-card" key={title}><span className="number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
    <section className="section-tight"><div className="shell split"><p className="statement">The goal is not more AI activity. It is better scientific work, stronger decisions, and capability the organization can trust.</p><div className="prose"><p>Practical adoption begins with repeatable research, evidence, and knowledge workflows where quality can be defined and improvement can be observed.</p><p>From there, domain copilots and agents should be designed around explicit guardrails: approved sources, traceability, human review, and clear escalation when confidence is low.</p><Link className="button button-secondary" href="/frameworks">View the working frameworks <ArrowRight size={17} aria-hidden /></Link></div></div></section>
    <section className="section-tight"><div className="shell cta-band"><h2>Bring scientific rigor and organizational realism to the AI conversation.</h2><Link className="button" href="/contact">Discuss a speaking invitation</Link></div></section>
  </>;
}
