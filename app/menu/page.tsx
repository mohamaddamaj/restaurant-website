"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { MENU_CATEGORIES, type MenuItem } from "@/data/menu";
import { resolveMenuCategory } from "@/lib/url-params";

const TAG_COLORS: Record<string, string> = {
  Vegetarian:     "#2D6A4F",
  Spicy:          "#C1121F",
  Seafood:        "#1B4F72",
  Premium:        "#7D6608",
  "Gluten Free":  "#5C4033",
  "Non-Alcoholic":"#4A235A",
  "House Special":"#784212",
  Wine:           "#6C3483",
};

const FILTERS = ["All", "Vegetarian", "Spicy", "Seafood", "Gluten Free", "Popular"];

function MenuPageContent({ initialCategory }: { initialCategory: string }) {
  const [activeCat, setActiveCat]       = useState(initialCategory);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch]             = useState("");

  const category = MENU_CATEGORIES.find(c => c.id === activeCat)!;

  const filtered = useMemo(() => {
    let items = category.items;
    if (activeFilter === "Popular")    items = items.filter(i => i.popular);
    else if (activeFilter !== "All")   items = items.filter(i => i.tags?.includes(activeFilter));
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
      );
    }
    return items;
  }, [category, activeFilter, search]);

  return (
    <>
      {/* ── Page Hero ── */}
      <section style={{
        background: "linear-gradient(135deg, var(--color-charcoal) 0%, #2C1810 60%, #1C1C1E 100%)",
        paddingTop: "calc(var(--nav-height) + 4rem)",
        paddingBottom: "4rem",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position:"absolute", top:"-100px", right:"-100px",
          width:400, height:400, borderRadius:"50%",
          border:"1px solid rgba(212,175,55,0.08)", pointerEvents:"none",
        }}/>
        <div className="container" style={{ position:"relative", zIndex:1, textAlign:"center" }}>
          <div className="section-label" style={{ justifyContent:"center", marginBottom:"1.25rem" }}>
            Our Menu
          </div>
          <h1 className="heading-section" style={{ color:"white", marginBottom:"1rem" }}>
            A Symphony of Flavours
          </h1>
          <p style={{ color:"rgba(255,255,255,0.65)", fontSize:"1.05rem", maxWidth:520, margin:"0 auto 2rem" }}>
            Fresh, seasonal, and handcrafted — every dish is a love letter to Mediterranean cuisine.
          </p>
          <Link href="/menu" className="btn btn-outline" id="view-menu-cta" style={{ display:"inline-flex" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
              <rect x="9" y="3" width="6" height="4" rx="1"/>
            </svg>
            Browse Full Menu
          </Link>
        </div>
      </section>

      <div style={{ background:"var(--color-cream)", minHeight:"60vh" }}>
        <div className="container" style={{ paddingTop:"2.5rem", paddingBottom:"5rem" }}>

          {/* ── Category Tabs ── */}
          <div style={{
            display:"flex", gap:"0.625rem", flexWrap:"wrap",
            marginBottom:"2rem",
            background:"var(--color-white)",
            borderRadius:"var(--radius-xl)",
            padding:"0.5rem",
            boxShadow:"var(--shadow-card)",
          }}>
            {MENU_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                id={`tab-${cat.id}`}
                type="button"
                onClick={() => { setActiveCat(cat.id); setActiveFilter("All"); setSearch(""); }}
                className={`menu-tab ${activeCat === cat.id ? "menu-tab-active" : ""}`}
              >
                <span style={{ fontSize:"1.1rem" }}>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* ── Category Header ── */}
          <div style={{
            background:"var(--color-charcoal)",
            borderRadius:"var(--radius-xl)",
            padding:"2rem 2.5rem",
            marginBottom:"2rem",
            display:"flex", flexWrap:"wrap", alignItems:"center", gap:"1.5rem",
          }}>
            <div style={{ fontSize:"3rem" }}>{category.icon}</div>
            <div style={{ flex:1 }}>
              <h2 style={{ fontFamily:"var(--font-display)", fontSize:"1.75rem", fontWeight:700, color:"white", marginBottom:"0.375rem" }}>
                {category.label}
              </h2>
              <p style={{ color:"rgba(255,255,255,0.6)", fontSize:"0.925rem" }}>{category.description}</p>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", background:"rgba(255,255,255,0.06)", borderRadius:"var(--radius-md)", padding:"0.5rem 1rem" }}>
              <span style={{ color:"var(--color-brand-gold)", fontSize:"0.8rem", fontWeight:600 }}>
                {category.items.length} dishes
              </span>
            </div>
          </div>

          {/* ── Filters + Search ── */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:"1rem", alignItems:"center", marginBottom:"2rem" }}>
            <div style={{ display:"flex", gap:"0.5rem", flexWrap:"wrap", flex:1 }}>
              {FILTERS.map(f => (
                <button
                  key={f}
                  id={`filter-${f.toLowerCase().replace(" ","-")}`}
                  onClick={() => setActiveFilter(f)}
                  style={{
                    padding:"0.45rem 1rem",
                    background: activeFilter === f ? "var(--color-brand-orange)" : "var(--color-white)",
                    color: activeFilter === f ? "white" : "var(--color-text-secondary)",
                    border: activeFilter === f ? "none" : "1px solid var(--color-divider)",
                    borderRadius:"var(--radius-sm)",
                    fontFamily:"var(--font-body)", fontWeight:500, fontSize:"0.8rem",
                    cursor:"pointer", transition:"all var(--transition)",
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            <div style={{ position:"relative", minWidth:200 }}>
              <svg style={{ position:"absolute", left:"0.875rem", top:"50%", transform:"translateY(-50%)", color:"var(--color-text-light)" }}
                width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                id="menu-search"
                type="search"
                placeholder="Search dishes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  paddingLeft:"2.5rem", paddingRight:"1rem", paddingTop:"0.5rem", paddingBottom:"0.5rem",
                  border:"1px solid var(--color-divider)",
                  borderRadius:"var(--radius-md)",
                  fontFamily:"var(--font-body)", fontSize:"0.875rem",
                  background:"var(--color-white)",
                  color:"var(--color-text-primary)",
                  outline:"none", width:"100%",
                  transition:"border-color var(--transition)",
                }}
                onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = "var(--color-brand-orange)"}
                onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = "var(--color-divider)"}
              />
            </div>
          </div>

          {/* ── Items Grid ── */}
          {filtered.length === 0 ? (
            <div style={{ textAlign:"center", padding:"5rem 0", color:"var(--color-text-secondary)" }}>
              <div style={{ fontSize:"3rem", marginBottom:"1rem" }}>🔍</div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:"1.35rem", fontWeight:600 }}>No dishes found</div>
              <p style={{ fontSize:"0.9rem", marginTop:"0.5rem" }}>Try a different search or filter</p>
            </div>
          ) : (
            <div style={{
              display:"grid",
              gridTemplateColumns:"repeat(auto-fill, minmax(300px,1fr))",
              gap:"1.25rem",
            }}>
              {filtered.map(item => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          )}

          {/* ── Allergen note ── */}
          <div style={{
            marginTop:"3rem",
            background:"var(--color-white)",
            borderRadius:"var(--radius-lg)",
            padding:"1.25rem 1.75rem",
            borderLeft:"4px solid var(--color-brand-gold)",
            display:"flex", gap:"1rem", alignItems:"flex-start",
          }}>
            <span style={{ fontSize:"1.25rem", flexShrink:0 }}>⚠️</span>
            <p style={{ color:"var(--color-text-secondary)", fontSize:"0.85rem", lineHeight:1.65 }}>
              <strong style={{ color:"var(--color-text-primary)" }}>Allergen Information:</strong>{" "}
              Please inform your server of any allergies or dietary requirements. Dishes may contain nuts, gluten, dairy, eggs, shellfish, or other allergens. Our kitchen is not allergen-free. All prices include VAT.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function MenuPageGate() {
  const searchParams = useSearchParams();
  const initialCategory = resolveMenuCategory(searchParams.get("cat"));
  return <MenuPageContent key={initialCategory} initialCategory={initialCategory} />;
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "60vh", background: "var(--color-cream)" }} />}>
      <MenuPageGate />
    </Suspense>
  );
}

function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <div
      id={`item-${item.id}`}
      className="card"
      style={{ padding:"1.5rem", position:"relative" }}
    >
      {/* Popular flame */}
      {item.popular && (
        <div style={{
          position:"absolute", top:"1rem", right:"1rem",
          background:"linear-gradient(135deg, var(--color-brand-orange), var(--color-brand-gold))",
          color:"white", borderRadius:"var(--radius-sm)",
          fontSize:"0.68rem", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase",
          padding:"0.2rem 0.6rem",
        }}>
          {item.badge || "Popular"}
        </div>
      )}

      {/* Item info */}
      <div style={{ marginBottom:"0.75rem" }}>
        <h3 style={{
          fontFamily:"var(--font-display)", fontSize:"1.15rem", fontWeight:600,
          color:"var(--color-text-primary)", marginBottom:"0.5rem",
          paddingRight: item.popular ? "5rem" : 0,
          lineHeight:1.3,
        }}>
          {item.name}
        </h3>
        <p style={{ color:"var(--color-text-secondary)", fontSize:"0.87rem", lineHeight:1.65 }}>
          {item.description}
        </p>
      </div>

      {/* Tags */}
      {item.tags && item.tags.length > 0 && (
        <div style={{ display:"flex", flexWrap:"wrap", gap:"0.375rem", marginBottom:"1rem" }}>
          {item.tags.map(tag => (
            <span
              key={tag}
              style={{
                background: `${TAG_COLORS[tag] || "#555"}22`,
                color: TAG_COLORS[tag] || "#555",
                border: `1px solid ${TAG_COLORS[tag] || "#555"}44`,
                borderRadius:"var(--radius-sm)",
                fontSize:"0.68rem", fontWeight:600,
                padding:"0.15rem 0.5rem",
                letterSpacing:"0.04em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Price + CTA */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:"auto", paddingTop:"0.75rem", borderTop:"1px solid var(--color-divider)" }}>
        <div style={{ fontFamily:"var(--font-display)", fontSize:"1.5rem", fontWeight:700, color:"var(--color-brand-orange)" }}>
          ${item.price}
        </div>
        <Link href={`/order?add=${item.id}`} className="menu-order-link">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.71L23 6H6"/>
          </svg>
          Order Now
        </Link>
      </div>
    </div>
  );
}
