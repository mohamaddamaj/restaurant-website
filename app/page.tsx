import type { Metadata } from "next";
import Link from "next/link";
import QuickReservation from "@/components/home/QuickReservation";
import { FEATURED_CATEGORIES, GALLERY_PREVIEW, HOME_STATS, REVIEWS } from "@/data/home";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: { absolute: `${RESTAURANT.name} — Italian-Mediterranean Fine Dining` },
  description:
    `Welcome to ${RESTAURANT.name} – an Italian-Mediterranean fine dining experience in the heart of New York. Reserve your table online today.`,
};

/* ─── Page ─────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <CategoriesSection />
      <ReservationBanner />
      <AboutPreview />
      <ReviewsSection />
      <GalleryPreview />
      <ContactPreview />
    </>
  );
}

/* ─── Hero ─────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div className="hero-bg" style={{ position: "absolute", inset: 0, zIndex: 0 }} aria-hidden="true" />

      {/* Content */}
      <div className="container" style={{ position:"relative", zIndex: 1, paddingTop:"calc(var(--nav-height) + 3rem)", paddingBottom:"5rem" }}>
        <div style={{ maxWidth: 780 }}>

          <div className="section-label animate-fade-in" style={{ color:"var(--color-brand-gold)", marginBottom:"1.5rem" }}>
            Fine Dining Experience
          </div>

          <h1 className="heading-hero animate-fade-in-up delay-100" style={{ color:"white", marginBottom:"1.5rem" }}>
            Where Every Meal<br />
            <span style={{
              background: "linear-gradient(135deg, var(--color-brand-orange), var(--color-brand-gold))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Becomes a Memory
            </span>
          </h1>

          <p className="animate-fade-in-up delay-200" style={{
            fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
            color: "rgba(255,255,255,0.8)",
            lineHeight: 1.7,
            maxWidth: 560,
            marginBottom: "2.5rem",
          }}>
            Indulge in an exquisite Italian-Mediterranean journey crafted by our award-winning chefs,
            in an atmosphere of warmth, elegance, and timeless hospitality.
          </p>

          <div className="animate-fade-in-up delay-300" style={{ display:"flex", gap:"1rem", flexWrap:"wrap" }}>
            <Link href="/reservation" className="btn btn-primary btn-lg" id="hero-reserve-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Reserve a Table
            </Link>
            <Link href="/order" className="btn btn-outline btn-lg" id="hero-order-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.71L23 6H6"/>
              </svg>
              Order Now
            </Link>
          </div>
        </div>

        {/* Floating Trust Badge */}
        <div className="animate-fade-in delay-600" style={{
          position: "absolute",
          right: "clamp(1.25rem,4vw,2.5rem)",
          bottom: "-2rem",
          background: "rgba(28,28,30,0.85)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(212,175,55,0.3)",
          borderRadius: "var(--radius-lg)",
          padding: "1.25rem 1.75rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          minWidth: 220,
        }}>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:"2rem", fontWeight:800, fontFamily:"var(--font-display)", color:"var(--color-brand-gold)" }}>4.9</div>
            <div style={{ color:"var(--color-brand-gold)", fontSize:"1rem", letterSpacing:1 }}>★★★★★</div>
          </div>
          <div style={{ borderLeft:"1px solid rgba(255,255,255,0.15)", paddingLeft:"1rem" }}>
            <div style={{ color:"white", fontWeight:600, fontSize:"0.95rem" }}>Google Rated</div>
            <div style={{ color:"rgba(255,255,255,0.55)", fontSize:"0.8rem" }}>{RESTAURANT.rating.count}+ reviews</div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position:"absolute", bottom:"2rem", left:"50%", transform:"translateX(-50%)",
        zIndex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"0.5rem",
      }}>
        <span style={{ color:"rgba(255,255,255,0.5)", fontSize:"0.7rem", letterSpacing:"0.15em", textTransform:"uppercase" }}>Scroll to explore</span>
        <div style={{
          width:24, height:40, border:"2px solid rgba(255,255,255,0.3)",
          borderRadius:12, display:"flex", justifyContent:"center", paddingTop:6,
        }}>
          <div style={{
            width:4, height:8, background:"rgba(255,255,255,0.6)", borderRadius:2,
            animation: "float 1.8s ease-in-out infinite",
          }} />
        </div>
      </div>
    </section>
  );
}

/* ─── Stats Bar ────────────────────────────────────────────── */
function StatsBar() {
  const STATS = HOME_STATS;
  return (
    <div style={{
      background: "var(--color-charcoal)",
      padding: "2rem 0",
      marginTop: "2rem",
    }}>
      <div className="container" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "1rem",
      }}>
        {STATS.map((s, i) => (
          <div key={i} style={{
            textAlign: "center",
            padding: "1rem",
            borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
          }}>
            <div style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 700,
              color: "var(--color-brand-gold)",
              lineHeight: 1,
              marginBottom: "0.4rem",
            }}>{s.value}</div>
            <div style={{ fontSize:"0.8rem", color:"rgba(255,255,255,0.55)", letterSpacing:"0.05em" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Categories ───────────────────────────────────────────── */
function CategoriesSection() {
  return (
    <section className="section" id="categories" style={{ background: "var(--color-cream)" }}>
      <div className="container">
        <div style={{ textAlign:"center", marginBottom:"clamp(2.5rem,5vw,4rem)" }}>
          <div className="section-label" style={{ justifyContent:"center" }}>Our Specialties</div>
          <h2 className="heading-section" style={{ marginBottom:"1rem" }}>
            A World of Flavours
          </h2>
          <p style={{ color:"var(--color-text-secondary)", maxWidth:480, margin:"0 auto", fontSize:"1.05rem" }}>
            From wood-fired classics to handcrafted cocktails — every dish tells a story of passion and craft.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}>
          {FEATURED_CATEGORIES.map((cat) => (
            <Link key={cat.id} href={cat.href} className="card" id={`category-${cat.id}`} style={{ display:"block", textDecoration:"none", cursor:"pointer" }}>
              <div className="cat-img-wrap">
                <div className={`cat-img cat-img-${cat.id}`} role="img" aria-label={cat.title} />
                <div style={{
                  position:"absolute", inset:0,
                  background:"linear-gradient(to top, rgba(28,28,30,0.75) 0%, transparent 55%)",
                }} />
                {/* Badge */}
                <div style={{
                  position:"absolute", top:"1rem", right:"1rem",
                  background:"var(--color-brand-orange)",
                  color:"white",
                  fontSize:"0.7rem", fontWeight:700,
                  letterSpacing:"0.08em", textTransform:"uppercase",
                  padding:"0.25rem 0.625rem",
                  borderRadius:"var(--radius-sm)",
                }}>
                  {cat.badge}
                </div>
              </div>
              <div style={{ padding:"1.5rem" }}>
                <h3 className="heading-card font-display" style={{ marginBottom:"0.5rem", fontFamily:"var(--font-display)" }}>
                  {cat.title}
                </h3>
                <p style={{ color:"var(--color-text-secondary)", fontSize:"0.9rem", lineHeight:1.6, marginBottom:"1rem" }}>
                  {cat.description}
                </p>
                <div style={{
                  display:"inline-flex", alignItems:"center", gap:"0.375rem",
                  color:"var(--color-brand-orange)", fontWeight:600, fontSize:"0.875rem",
                }}>
                  Explore Menu
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div style={{ textAlign:"center", marginTop:"3rem" }}>
          <Link href="/menu" className="btn btn-outline-dark btn-lg" id="view-full-menu-btn">
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Reservation Banner ───────────────────────────────────── */
function ReservationBanner() {
  return (
    <section id="reservation-banner" style={{
      background: "linear-gradient(135deg, var(--color-charcoal) 0%, #2C1810 50%, var(--color-charcoal) 100%)",
      padding: "clamp(3rem,6vw,5rem) 0",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative circles */}
      <div style={{
        position:"absolute", top:"-80px", right:"-80px",
        width:300, height:300, borderRadius:"50%",
        border:"1px solid rgba(212,175,55,0.1)",
        pointerEvents:"none",
      }} />
      <div style={{
        position:"absolute", bottom:"-60px", left:"-60px",
        width:240, height:240, borderRadius:"50%",
        border:"1px solid rgba(232,97,26,0.12)",
        pointerEvents:"none",
      }} />

      <div className="container" style={{ position:"relative", zIndex:1, display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:"2.5rem" }}>
        <div style={{ flex:"1 1 400px" }}>
          <div className="section-label" style={{ marginBottom:"1.25rem" }}>Make a Reservation</div>
          <h2 className="heading-section" style={{ color:"white", marginBottom:"1rem" }}>
            Book Your<br />
            <span style={{ color:"var(--color-brand-gold)" }}>Perfect Evening</span>
          </h2>
          <p style={{ color:"rgba(255,255,255,0.65)", fontSize:"1rem", lineHeight:1.7, maxWidth:460 }}>
            Whether it&apos;s a romantic dinner, a family celebration, or a business gathering —
            we&apos;ll ensure your experience is nothing short of extraordinary.
          </p>
          <div style={{ display:"flex", gap:"1.5rem", marginTop:"2rem", flexWrap:"wrap" }}>
            {[
              { icon:"🕐", text:"Mon–Thu: 12 PM – 10 PM" },
              { icon:"🍷", text:"Fri–Sat: Until 11:30 PM" },
            ].map(item => (
              <div key={item.icon} style={{ display:"flex", alignItems:"center", gap:"0.5rem", color:"rgba(255,255,255,0.65)", fontSize:"0.875rem" }}>
                <span>{item.icon}</span> {item.text}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Reservation Form */}
        <div style={{
          flex:"1 1 340px",
          background:"rgba(255,255,255,0.05)",
          backdropFilter:"blur(12px)",
          border:"1px solid rgba(255,255,255,0.1)",
          borderRadius:"var(--radius-xl)",
          padding:"2rem",
        }}>
          <h3 style={{ color:"white", fontFamily:"var(--font-display)", fontSize:"1.35rem", fontWeight:600, marginBottom:"1.5rem" }}>
            Quick Reservation
          </h3>
          <QuickReservation />
        </div>
      </div>
    </section>
  );
}

/* ─── About Preview ────────────────────────────────────────── */
function AboutPreview() {
  return (
    <section className="section" id="about-preview" style={{ background:"var(--color-cream-dark)" }}>
      <div className="container" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(320px,1fr))", gap:"clamp(2rem,5vw,5rem)", alignItems:"center" }}>

        {/* Image side */}
        <div style={{ position:"relative" }}>
          {/* Main image */}
          <div style={{
            height: "clamp(380px,45vw,520px)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
            background: "linear-gradient(135deg,#2C1810 0%,#8B4513 40%,#D2691E 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "6rem",
            boxShadow: "var(--shadow-lg)",
          }}>
            🍽️
          </div>
          {/* Floating badge */}
          <div style={{
            position: "absolute",
            bottom: "-1.5rem",
            right: "-1rem",
            background: "var(--color-brand-orange)",
            color: "white",
            borderRadius: "var(--radius-lg)",
            padding: "1.25rem 1.5rem",
            boxShadow: "var(--shadow-warm)",
            textAlign: "center",
          }}>
            <div style={{ fontFamily:"var(--font-display)", fontSize:"1.75rem", fontWeight:800, lineHeight:1 }}>15</div>
            <div style={{ fontSize:"0.7rem", fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", marginTop:"0.25rem", opacity:0.9 }}>
              Years of Craft
            </div>
          </div>
          {/* Decorative ring */}
          <div style={{
            position:"absolute", top:"-1rem", left:"-1rem",
            width:80, height:80, borderRadius:"50%",
            border:"3px solid var(--color-brand-gold)",
            opacity:0.3,
          }} />
        </div>

        {/* Text side */}
        <div>
          <div className="section-label" style={{ marginBottom:"1.25rem" }}>Our Story</div>
          <div className="ornament" />
          <h2 className="heading-section" style={{ marginBottom:"1.25rem" }}>
            Crafted with Passion,<br />Served with Soul
          </h2>
          <p style={{ color:"var(--color-text-secondary)", lineHeight:1.8, fontSize:"1rem", marginBottom:"1.25rem" }}>
            Founded in 2009, {RESTAURANT.name} was born from a deep love for authentic Mediterranean cuisine and the belief that dining should be an experience that nourishes not just the body, but the spirit.
          </p>
          <p style={{ color:"var(--color-text-secondary)", lineHeight:1.8, fontSize:"1rem", marginBottom:"2rem" }}>
            Our award-winning Head Chef, Marco Romani, trained in Rome, Naples, and Barcelona, brings the finest flavours of the Mediterranean to every plate — using only the freshest, locally-sourced ingredients.
          </p>

          {/* Values */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", marginBottom:"2rem" }}>
            {[
              { icon:"🌿", title:"Farm to Table",   desc:"Locally sourced, seasonal produce" },
              { icon:"🍷", title:"Wine Expertise",   desc:"Curated Mediterranean wine list" },
              { icon:"👨‍🍳", title:"Master Chefs",     desc:"15+ years of culinary excellence" },
              { icon:"🌟", title:"Private Events",   desc:"Bespoke dining experiences" },
            ].map(v => (
              <div key={v.title} style={{
                background:"var(--color-white)",
                borderRadius:"var(--radius-md)",
                padding:"1rem",
                boxShadow:"var(--shadow-card)",
              }}>
                <div style={{ fontSize:"1.5rem", marginBottom:"0.5rem" }}>{v.icon}</div>
                <div style={{ fontWeight:600, fontSize:"0.875rem", color:"var(--color-text-primary)", marginBottom:"0.25rem" }}>{v.title}</div>
                <div style={{ fontSize:"0.78rem", color:"var(--color-text-secondary)" }}>{v.desc}</div>
              </div>
            ))}
          </div>

          <Link href="/about" className="btn btn-primary" id="about-read-more-btn">
            Discover Our Story
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Reviews ──────────────────────────────────────────────── */
function ReviewsSection() {
  return (
    <section className="section" id="reviews" style={{ background:"var(--color-cream)" }}>
      <div className="container">
        <div style={{ textAlign:"center", marginBottom:"clamp(2.5rem,5vw,4rem)" }}>
          <div className="section-label" style={{ justifyContent:"center" }}>What Guests Say</div>
          <h2 className="heading-section" style={{ marginBottom:"1rem" }}>
            Loved by Food Lovers
          </h2>
          <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", justifyContent:"center", marginBottom:"0.75rem" }}>
            <span style={{ color:"var(--color-brand-gold)", fontSize:"1.4rem" }}>★★★★★</span>
            <span style={{ fontFamily:"var(--font-display)", fontSize:"1.5rem", fontWeight:700, color:"var(--color-text-primary)" }}>4.9</span>
            <span style={{ color:"var(--color-text-secondary)", fontSize:"0.9rem" }}>from {RESTAURANT.rating.count}+ reviews on Google</span>
          </div>
        </div>

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit, minmax(280px,1fr))",
          gap:"1.5rem",
        }}>
          {REVIEWS.map((r, i) => (
            <div key={i} className="card" style={{ padding:"2rem" }}>
              {/* Header */}
              <div style={{ display:"flex", alignItems:"center", gap:"1rem", marginBottom:"1.25rem" }}>
                <div style={{
                  width:48, height:48, borderRadius:"50%",
                  background:`linear-gradient(135deg, var(--color-brand-orange), var(--color-brand-gold))`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  color:"white", fontWeight:700, fontSize:"0.9rem",
                  flexShrink: 0,
                }}>
                  {r.avatar}
                </div>
                <div>
                  <div style={{ fontWeight:600, fontSize:"0.95rem", color:"var(--color-text-primary)" }}>{r.name}</div>
                  <div style={{ color:"var(--color-text-light)", fontSize:"0.78rem" }}>{r.date}</div>
                </div>
                <div style={{ marginLeft:"auto", flexShrink:0 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--color-brand-gold)" opacity="0.3">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 16L12 15.45 7.77 18l1.12-4.81-3.73-3.23 4.92-.42L12 5l1.92 4.53 4.92.42-3.73 3.23L16.23 18z"/>
                  </svg>
                </div>
              </div>

              {/* Stars */}
              <div style={{ color:"var(--color-brand-gold)", fontSize:"0.95rem", marginBottom:"0.875rem", letterSpacing:2 }}>
                {"★".repeat(r.rating)}
              </div>

              {/* Quote */}
              <p style={{ color:"var(--color-text-secondary)", fontSize:"0.9rem", lineHeight:1.75, fontStyle:"italic", marginBottom:"1.25rem" }}>
                &quot;{r.text}&quot;
              </p>

              {/* Tag */}
              <div style={{
                display:"inline-flex", alignItems:"center",
                background:"var(--color-cream)", color:"var(--color-brand-orange)",
                borderRadius:"var(--radius-sm)", padding:"0.25rem 0.75rem",
                fontSize:"0.75rem", fontWeight:600,
              }}>
                {r.tag}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign:"center", marginTop:"3rem" }}>
          <a
            href="https://g.page/bella-vista-reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-dark"
            id="view-all-reviews-btn"
          >
            Read All Reviews on Google
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
              <polyline points="15,3 21,3 21,9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Gallery Preview ──────────────────────────────────────── */
function GalleryPreview() {
  return (
    <section className="section" id="gallery-preview" style={{ background:"var(--color-charcoal)" }}>
      <div className="container">
        <div style={{ display:"flex", flexWrap:"wrap", alignItems:"flex-end", justifyContent:"space-between", gap:"1.5rem", marginBottom:"clamp(2rem,4vw,3rem)" }}>
          <div>
            <div className="section-label" style={{ marginBottom:"1rem" }}>Gallery</div>
            <h2 className="heading-section" style={{ color:"white" }}>
              A Feast for<br />the Eyes
            </h2>
          </div>
          <Link href="/gallery" className="btn btn-outline" id="view-gallery-btn">
            View Full Gallery
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        <div className="gallery-grid">
          {GALLERY_PREVIEW.map((item, i) => (
            <Link
              key={item.id}
              href="/gallery"
              className="gallery-item"
              id={`gallery-item-${item.id}`}
              style={{
                display: "block",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                background: item.color,
                aspectRatio: i === 0 ? "4/3" : "1/1",
                position: "relative",
                cursor: "pointer",
              }}
            >
              <div className="gallery-item-inner" style={{
                position:"absolute", inset:0,
                display:"flex", flexDirection:"column",
                alignItems:"center", justifyContent:"center",
                gap:"0.5rem",
              }}>
                <div style={{ fontSize: i === 0 ? "4rem" : "2.5rem" }}>{item.icon}</div>
                <div style={{
                  color:"rgba(255,255,255,0.85)",
                  fontWeight:600, fontSize: i === 0 ? "1.1rem" : "0.85rem",
                  textAlign:"center", textShadow:"0 2px 8px rgba(0,0,0,0.4)",
                  letterSpacing:"0.02em",
                }}>
                  {item.label}
                </div>
              </div>
              <div className="gallery-item-overlay" style={{ position:"absolute", inset:0, pointerEvents:"none" }} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact Preview ──────────────────────────────────────── */
function ContactPreview() {
  return (
    <section className="section" id="contact-preview" style={{ background:"var(--color-cream)" }}>
      <div className="container">
        <div style={{ textAlign:"center", marginBottom:"clamp(2.5rem,5vw,4rem)" }}>
          <div className="section-label" style={{ justifyContent:"center" }}>Find Us</div>
          <h2 className="heading-section" style={{ marginBottom:"1rem" }}>Visit {RESTAURANT.name}</h2>
          <p style={{ color:"var(--color-text-secondary)", maxWidth:460, margin:"0 auto" }}>
            Located in the heart of Manhattan — come experience the warmth of our dining room.
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px,1fr))", gap:"1.5rem", marginBottom:"3rem" }}>
          {[
            {
              id:"contact-address",
              icon:"📍",
              title:"Address",
              detail:RESTAURANT.address.street,
              sub:RESTAURANT.address.city,
              action:{ label:"Get Directions", href:RESTAURANT.directionsUrl },
            },
            {
              id:"contact-phone",
              icon:"📞",
              title:"Phone",
              detail:RESTAURANT.phone,
              sub:"During opening hours",
              action:{ label:"Call Now", href:`tel:${RESTAURANT.phoneRaw}` },
            },
            {
              id:"contact-email",
              icon:"✉️",
              title:"Email",
              detail:RESTAURANT.email,
              sub:"Questions and private events",
              action:{ label:"Send Email", href:`mailto:${RESTAURANT.email}` },
            },
            {
              id:"contact-hours",
              icon:"🕐",
              title:"Hours",
              detail:`Mon–Thu: ${RESTAURANT.hours[0].hours}`,
              sub:`Fri–Sat: ${RESTAURANT.hours[1].hours} · Sun: ${RESTAURANT.hours[2].hours}`,
              action:{ label:"Reserve Now", href:"/reservation" },
            },
          ].map(c => (
            <div key={c.id} id={c.id} className="card" style={{ padding:"2rem", textAlign:"center" }}>
              <div style={{ fontSize:"2.5rem", marginBottom:"1rem" }}>{c.icon}</div>
              <h3 style={{ fontFamily:"var(--font-display)", fontSize:"1.2rem", fontWeight:600, marginBottom:"0.5rem" }}>{c.title}</h3>
              <p style={{ color:"var(--color-text-primary)", fontWeight:500, marginBottom:"0.25rem", fontSize:"0.95rem" }}>{c.detail}</p>
              <p style={{ color:"var(--color-text-secondary)", fontSize:"0.85rem", marginBottom:"1.25rem" }}>{c.sub}</p>
              <a href={c.action.href} className="btn btn-primary btn-sm" style={{ justifyContent:"center" }}>
                {c.action.label}
              </a>
            </div>
          ))}
        </div>

        {/* Map Embed */}
        <div style={{
          width:"100%", height:"clamp(280px,40vw,420px)",
          borderRadius:"var(--radius-xl)",
          overflow:"hidden",
          boxShadow:"var(--shadow-lg)",
          border:"1px solid var(--color-divider)",
        }}>
          <iframe
            title={`${RESTAURANT.name} Restaurant Location`}
            src={RESTAURANT.mapEmbed}
            width="100%"
            height="100%"
            style={{ border:0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div style={{ textAlign:"center", marginTop:"2.5rem" }}>
          <Link href="/contact" className="btn btn-outline-dark btn-lg" id="full-contact-btn">
            Contact Page
          </Link>
        </div>
      </div>
    </section>
  );
}
