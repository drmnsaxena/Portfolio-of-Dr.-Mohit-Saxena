"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const primary = [
  ["About", "/about"],
  ["Experience", "/experience"],
  ["Impact", "/impact"],
  ["AI & R&D", "/ai-rd"],
  ["Ideas", "/thought-leadership"],
  ["Speaking", "/speaking-teaching"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="wordmark" href="/" aria-label="Dr. Mohit Saxena home">
          <span>MS</span>
          <span className="wordmark-text">Dr. Mohit Saxena</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {primary.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link className="button button-small desktop-contact" href="/contact">Contact</Link>
          <button className="icon-button menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label="Toggle navigation">
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav shell" aria-label="Mobile navigation">
          {primary.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/frameworks">Frameworks</Link>
          <Link href="/media">Media</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      )}
    </header>
  );
}
