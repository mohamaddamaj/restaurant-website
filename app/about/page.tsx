import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "About Us",
  description:
    `Discover the story, mission, and team behind ${RESTAURANT.name} — Italian-Mediterranean fine dining since 2009.`,
};

const TEAM = [
  { name: "Marco Romani", role: "Head Chef", bio: "Trained in Rome, Naples, and Barcelona. 20+ years of Mediterranean cuisine.", icon: "👨‍🍳" },
  { name: "Elena Vasquez", role: "Pastry Chef", bio: "Award-winning desserts crafted with seasonal ingredients and classical technique.", icon: "🍮" },
  { name: "David Chen", role: "Sommelier", bio: "Curates our 180-label wine cellar with pairings for every course.", icon: "🍷" },
  { name: "Sofia Laurent", role: "General Manager", bio: "Ensures every guest feels welcomed, valued, and celebrated.", icon: "✨" },
];

const VALUES = [
  { icon: "🌿", title: "Farm to Table", desc: "Locally sourced, seasonal produce from trusted regional farmers." },
  { icon: "❤️", title: "Hospitality First", desc: "Warm, attentive service that makes every guest feel at home." },
  { icon: "⭐", title: "Culinary Excellence", desc: "Traditional techniques meet modern creativity in every dish." },
  { icon: "🌍", title: "Sustainability", desc: "Responsible sourcing and minimal waste across our kitchen." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title="Our Story"
        description={`Founded in 2009, ${RESTAURANT.name} was born from a love of authentic Mediterranean cuisine and timeless hospitality.`}
      />

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container about-story-grid">
          <div className="about-story-visual" aria-hidden="true">
            <span>🍽️</span>
          </div>
          <div>
            <div className="section-label">Restaurant Story</div>
            <div className="ornament" />
            <h2 className="heading-section" style={{ marginBottom: "1.25rem" }}>
              Crafted with Passion, Served with Soul
            </h2>
            <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
              What began as a small family trattoria in Lower Manhattan has grown into one of New York&apos;s most beloved
              fine dining destinations. Our founders, Antonio and Lucia Bellini, dreamed of bringing the warmth of a
              Southern Italian kitchen to the heart of the city.
            </p>
            <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8, marginBottom: "2rem" }}>
              Today, under Head Chef Marco Romani, we honour that legacy while pushing boundaries — wood-fired pizzas,
              handmade pasta, and dishes that celebrate the seasons.
            </p>
            <Link href="/reservation" className="btn btn-primary">
              Reserve Your Table
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-cream-dark)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Mission & Values</div>
            <h2 className="heading-section">What We Stand For</h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v) => (
              <div key={v.title} className="card" style={{ padding: "2rem", textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{v.icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", marginBottom: "0.5rem" }}>{v.title}</h3>
                <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem", lineHeight: 1.65 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-charcoal)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Meet the Team</div>
            <h2 className="heading-section" style={{ color: "white" }}>The People Behind the Plate</h2>
          </div>
          <div className="team-grid">
            {TEAM.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-avatar">{member.icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", color: "white", fontSize: "1.2rem", marginBottom: "0.25rem" }}>{member.name}</h3>
                <div style={{ color: "var(--color-brand-gold)", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.75rem" }}>{member.role}</div>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", lineHeight: 1.65 }}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: 640 }}>
          <div className="section-label" style={{ justifyContent: "center" }}>History</div>
          <h2 className="heading-section" style={{ marginBottom: "1.5rem" }}>15 Years of Excellence</h2>
          <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8, marginBottom: "2rem" }}>
            From our first wood-fired oven in 2009 to earning a {RESTAURANT.rating.value}-star Google rating with {RESTAURANT.rating.count}+ reviews, {RESTAURANT.name}
            has remained committed to one promise: every meal should feel like a celebration.
          </p>
          <Link href="/gallery" className="btn btn-outline-dark">
            View Our Gallery
          </Link>
        </div>
      </section>
    </>
  );
}
