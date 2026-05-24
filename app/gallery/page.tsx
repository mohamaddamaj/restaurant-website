"use client";

import { useState, useMemo } from "react";
import PageHero from "@/components/PageHero";
import { GALLERY_ITEMS, GALLERY_FILTERS } from "@/data/gallery";

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>("all");

  const items = useMemo(
    () => (filter === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter)),
    [filter]
  );

  return (
    <>
      <PageHero
        label="Gallery"
        title="A Feast for the Eyes"
        description="Explore our dishes, dining spaces, celebrations, and the team behind every unforgettable meal."
      />

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="gallery-filters">
            {GALLERY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`filter-chip ${filter === f.id ? "filter-chip-active" : ""}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="gallery-page-grid">
            {items.map((item, i) => (
              <div
                key={item.id}
                className={`gallery-page-item ${i === 0 && filter === "all" ? "gallery-page-featured" : ""}`}
                style={{ background: item.gradient }}
              >
                <div className="gallery-page-content">
                  <span className="gallery-page-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <span className="gallery-page-cat">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
