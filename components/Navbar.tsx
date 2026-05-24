"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import SocialIcon from "@/components/SocialIcon";
import { RESTAURANT } from "@/data/restaurant";

const NAV_LINKS = [
  { href: "/",           label: "Home" },
  { href: "/menu",       label: "Menu" },
  { href: "/reservation",label: "Reserve" },
  { href: "/order",      label: "Order Online" },
  { href: "/gallery",    label: "Gallery" },
  { href: "/about",      label: "About" },
  { href: "/contact",    label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : "at-top"}`} role="navigation" aria-label="Main navigation">
        <div className="container" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", width:"100%" }}>

          {/* ── Logo ── */}
          <Link href="/" className="logo" aria-label={`${RESTAURANT.name} Home`} style={{ display:"flex", alignItems:"center", gap:"0.5rem", zIndex:10 }}>
            <div style={{
              width: 42, height: 42,
              background: "linear-gradient(135deg, var(--color-brand-orange), var(--color-brand-gold))",
              borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8 2 5 5 5 9c0 3.5 2.5 7 7 11 4.5-4 7-7.5 7-11 0-4-3-7-7-7z" fill="white" opacity="0.9"/>
                <path d="M8 9.5C8 7.6 9.8 6 12 6s4 1.6 4 3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div style={{ lineHeight: 1.1 }}>
              <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:"1.25rem", color: scrolled ? "white" : "white", letterSpacing:"-0.01em" }}>
                {RESTAURANT.name}
              </div>
              <div style={{ fontFamily:"var(--font-body)", fontSize:"0.6rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"var(--color-brand-gold)", fontWeight:600 }}>
                {RESTAURANT.tagline}
              </div>
            </div>
          </Link>

          {/* ── Desktop Links ── */}
          <ul style={{ display:"flex", alignItems:"center", gap:"0.25rem", listStyle:"none", margin:0, padding:0 }} className="desktop-nav">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.88)",
                    padding: "0.5rem 0.875rem",
                    borderRadius: "var(--radius-sm)",
                    transition: "all var(--transition)",
                    display: "block",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.color = "white";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.88)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* ── Desktop CTA ── */}
          <Link href="/reservation" className="btn btn-primary btn-sm desktop-nav" id="nav-reserve-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Reserve a Table
          </Link>

          {/* ── Mobile Hamburger ── */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="mobile-menu-btn"
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "0.5rem",
              zIndex: 10,
              color: "white",
            }}
          >
            <div style={{
              width: 24, height: 24,
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              padding: "3px 0",
            }}>
              <span style={{
                display: "block", height: 2, background: "currentColor", borderRadius: 2,
                transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none",
              }}/>
              <span style={{
                display: "block", height: 2, background: "currentColor", borderRadius: 2,
                transition: "all 0.3s", opacity: menuOpen ? 0 : 1,
              }}/>
              <span style={{
                display: "block", height: 2, background: "currentColor", borderRadius: 2,
                transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none",
              }}/>
            </div>
          </button>
        </div>
      </nav>

      {/* ── Mobile Drawer Overlay ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 850,
          background: "rgba(0,0,0,0.5)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.3s",
          backdropFilter: "blur(4px)",
        }}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* ── Mobile Drawer ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{
          position: "fixed",
          top: 0, right: 0, bottom: 0,
          width: "min(320px, 85vw)",
          background: "var(--color-charcoal)",
          zIndex: 900,
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
          display: "flex",
          flexDirection: "column",
          padding: "2rem 1.5rem",
          overflowY: "auto",
        }}
      >
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"2.5rem" }}>
          <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:"1.35rem", color:"white" }}>
            {RESTAURANT.name}
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            style={{ background:"none", border:"none", cursor:"pointer", color:"rgba(255,255,255,0.7)", padding:"0.25rem" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <nav>
          <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:"0.25rem" }}>
            {NAV_LINKS.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "block",
                    padding: "0.875rem 1rem",
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: "1.05rem",
                    color: "rgba(255,255,255,0.85)",
                    borderRadius: "var(--radius-md)",
                    transition: "all var(--transition)",
                    borderBottom: i < NAV_LINKS.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.color = "white";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                    (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)";
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ marginTop:"auto", paddingTop:"2rem" }}>
          <Link
            href="/reservation"
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary"
            style={{ width:"100%", justifyContent:"center" }}
            id="mobile-reserve-btn"
          >
            Reserve a Table
          </Link>
          <div style={{ marginTop:"1.5rem", display:"flex", gap:"1rem", justifyContent:"center" }}>
            {[
              { href: RESTAURANT.social.instagram, icon: "instagram" },
              { href: RESTAURANT.social.facebook, icon: "facebook" },
              { href: RESTAURANT.social.twitter, icon: "twitter" },
            ].map(s => (
              <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer"
                aria-label={s.icon} className="nav-social-link"
              >
                <SocialIcon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
