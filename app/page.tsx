import Link from "next/link";
import { ArrowRight, BookOpen, BriefcaseBusiness, Mic2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { caseStudies, expertise, leadershipPrinciples, metrics, site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Physician · Strategist · Analytics & AI Leader</p>
            <h1>Transforming R&D through <span>strategy, science & responsible AI.</span></h1>
            <p className="lead">{site.description}</p>
            <p className="hero-kicker">{site.brandTitle}</p>
            <div className="hero-actions">
              <Link className="button" href="/impact">Explore impact <ArrowRight size={17} aria-hidden /></Link>
              <Link className="button button-secondary" href="/speaking-teaching">Speaking & teaching</Link>
              <Link className="button button-secondary" href="/contact">Contact</Link>
            </div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-card"><img src="/dr-mohit-saxena.jpg" alt="Portrait of Dr. Mohit Saxena" /></div>
            <div className="portrait-caption"><strong>Dr. Mohit Saxena</strong><span>{site.credentials} · Delhi NCR, India</span></div>
          </div>
        </div>
      </section>

      <section className="metrics" aria-label="Professional scale">
        <div className="shell metrics-grid">
          {metrics.map((metric) => <div className="metric" key={metric.id}><span className="metric-value">{metric.value}</span><strong>{metric.label}</strong><p>{metric.context}</p></div>)}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="A distinctive perspective" title="Clinical grounding. Consulting discipline. Enterprise scale." intro="Dr. Saxena brings together the way a physician listens, the way a strategist frames ambiguity, and the way an operating leader builds capability that lasts." /></Reveal>
          <div className="cards-3">
            <Reveal><div className="editorial-card"><span className="number">01</span><h3>Physician-informed</h3><p>Patient-centered thinking and scientific literacy create a grounded starting point for complex healthcare decisions.</p></div></Reveal>
            <Reveal><div className="editorial-card"><span className="number">02</span><h3>Strategy-led</h3><p>Unstructured questions become clear choices through evidence, analytics, primary research, and practical recommendation.</p></div></Reveal>
            <Reveal><div className="editorial-card"><span className="number">03</span><h3>Built to scale</h3><p>Strong teams, reusable knowledge, and purposeful governance turn individual expertise into enterprise capability.</p></div></Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell split">
          <p className="statement">AI creates value when it strengthens expert judgment—not when it obscures accountability.</p>
          <div className="prose"><p>Dr. Saxena’s approach to AI starts with the decision, the evidence standard, and the human responsibility surrounding both.</p><p>That means selecting practical workflows, codifying repeatable expertise, validating outputs, and building the confidence required for responsible adoption.</p><Link className="button button-secondary" href="/ai-rd">Explore the AI & R&D perspective <ArrowRight size={17} aria-hidden /></Link></div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeading eyebrow="Selected impact" title="Leadership translated into operating outcomes." intro="Anonymized stories from healthcare strategy, research operations, team transformation, and responsible AI adoption." />
          <div className="cards-3">
            {caseStudies.slice(0, 3).map((item, index) => <Reveal key={item.id}><div className="editorial-card"><span className="number">0{index + 1} · {item.eyebrow}</span><h3>{item.title}</h3><p>{item.impact}</p></div></Reveal>)}
          </div>
          <div className="hero-actions"><Link className="button button-secondary" href="/impact">View all impact stories <ArrowRight size={17} aria-hidden /></Link></div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <SectionHeading eyebrow="Leadership principles" title="A way of working shaped by trust, clarity, and capability." />
          <div className="cards-3">{leadershipPrinciples.map((principle, index) => <div className="editorial-card" key={principle.title}><span className="number">0{index + 1}</span><h3>{principle.title}</h3><p>{principle.text}</p></div>)}</div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell split">
          <div><p className="eyebrow">Areas of focus</p><h2>Where science meets enterprise decision-making.</h2></div>
          <div className="tag-cloud">{expertise.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell cards-3">
          <div className="editorial-card"><BriefcaseBusiness size={24} aria-hidden /><h3>Executive leadership</h3><p>Senior roles at the intersection of analytics, healthcare, R&D operations, and enterprise transformation.</p></div>
          <div className="editorial-card"><Mic2 size={24} aria-hidden /><h3>Speaking</h3><p>Practical perspectives on responsible AI, scientific intelligence, and future-ready teams.</p></div>
          <div className="editorial-card"><BookOpen size={24} aria-hidden /><h3>Teaching & mentoring</h3><p>Guest teaching, executive education, and mentoring grounded in applied industry experience.</p></div>
        </div>
      </section>

      <section className="section-tight"><div className="shell cta-band"><h2>Complex healthcare questions deserve scientific depth—and strategic clarity.</h2><Link className="button" href="/contact">Start a conversation <ArrowRight size={17} aria-hidden /></Link></div></section>
    </>
  );
}
