import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Contact", description: "Contact Dr. Mohit Saxena about leadership, speaking, guest teaching, mentoring, or an advisory conversation.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <>
    <PageHero eyebrow="Contact" title="Start with the question that matters." intro="For senior leadership opportunities, speaking invitations, guest teaching, mentoring, or a strategic advisory conversation." />
    <section className="section"><div className="shell contact-grid"><aside className="contact-aside"><div><p className="eyebrow">Email</p><a href={`mailto:${site.email}`}>{site.email}</a></div><div><p className="eyebrow">Location</p><p>{site.location}</p></div><div><p className="eyebrow">LinkedIn</p><a href={site.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/drmnsaxena</a></div><p className="publication-context">Please do not include confidential, proprietary, or patient-identifying information in your message.</p></aside><ContactForm /></div></section>
  </>;
}
