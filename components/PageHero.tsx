type PageHeroProps = {
  label: string;
  title: string;
  description: string;
  children?: React.ReactNode;
};

export default function PageHero({ label, title, description, children }: PageHeroProps) {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, var(--color-charcoal) 0%, #2C1810 60%, #1C1C1E 100%)",
        paddingTop: "calc(var(--nav-height) + 4rem)",
        paddingBottom: "4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-80px",
          right: "-80px",
          width: 350,
          height: 350,
          borderRadius: "50%",
          border: "1px solid rgba(212,175,55,0.08)",
          pointerEvents: "none",
        }}
      />
      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <div className="section-label" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>
          {label}
        </div>
        <h1 className="heading-section" style={{ color: "white", marginBottom: "1rem" }}>
          {title}
        </h1>
        <p
          style={{
            color: "rgba(255,255,255,0.65)",
            fontSize: "1.05rem",
            maxWidth: 520,
            margin: "0 auto",
          }}
        >
          {description}
        </p>
        {children && <div style={{ marginTop: "2rem" }}>{children}</div>}
      </div>
    </section>
  );
}
