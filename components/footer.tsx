import Link from "next/link";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-statement">
        <p className="eyebrow">A closing thought</p>
        <h2>The future of R&D will be shaped by people who know how to combine science, strategy, and intelligence.</h2>
      </div>
      <div className="shell footer-grid">
        <div>
          <strong>{site.name}</strong>
          <p>{site.brandTitle}<br />{site.location}</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/about">About</Link>
          <Link href="/impact">Impact</Link>
          <Link href="/frameworks">Frameworks</Link>
          <Link href="/media">Media</Link>
        </nav>
        <div className="footer-links">
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link href="/contact">Start a conversation</Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Dr. Mohit Saxena</span>
        <span>Science · Strategy · Responsible AI</span>
      </div>
    </footer>
  );
}
