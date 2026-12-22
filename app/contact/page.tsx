"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";
import { RESTAURANT, whatsappUrl } from "@/data/restaurant";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setSubmitted(true);
    } catch {
      setErrors({ message: "Could not send message. Please call us directly." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero
        label="Contact Us"
        title="Get in Touch"
        description="Questions, events, feedback, or reservations — we're here to help."
      />

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container contact-layout">
          <div>
            {submitted ? (
              <div className="card" style={{ padding: "2.5rem", textAlign: "center" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✉️</div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginBottom: "0.75rem" }}>Message Sent!</h2>
                <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem" }}>
                  Thank you, {form.name}. We&apos;ll respond to <strong>{form.email}</strong> as soon as possible.
                </p>
                <button type="button" className="btn btn-outline-dark" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" }); }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="card" style={{ padding: "2rem" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginBottom: "1.5rem" }}>Send a Message</h2>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-row-2">
                    <FormField label="Full Name" error={errors.name}>
                      <input className="form-input" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="Your name" />
                    </FormField>
                    <FormField label="Phone" error={errors.phone}>
                      <input className="form-input" type="tel" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} placeholder="Optional" />
                    </FormField>
                  </div>
                  <FormField label="Email" error={errors.email}>
                    <input className="form-input" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} placeholder="you@example.com" />
                  </FormField>
                  <FormField label="Subject">
                    <select className="form-input" value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}>
                      {["General Inquiry", "Reservation", "Private Event", "Feedback", "Careers"].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </FormField>
                  <FormField label="Message" error={errors.message}>
                    <textarea className="form-input" rows={4} value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} placeholder="How can we help?" style={{ resize: "vertical" }} />
                  </FormField>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center" }} disabled={loading}>
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>
            )}
          </div>

          <aside className="contact-sidebar">
            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 className="footer-col-title" style={{ marginBottom: "1rem" }}>Contact Information</h3>
              <div className="contact-info-list">
                <div><span>📍</span><div><strong>Address</strong><br />{RESTAURANT.address.street}<br />{RESTAURANT.address.city}</div></div>
                <div><span>📞</span><div><strong>Phone</strong><br /><a href={`tel:${RESTAURANT.phoneRaw}`}>{RESTAURANT.phone}</a></div></div>
                <div><span>✉️</span><div><strong>Email</strong><br /><a href={`mailto:${RESTAURANT.email}`}>{RESTAURANT.email}</a></div></div>
              </div>
              <a href={whatsappUrl(RESTAURANT.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="footer-whatsapp-btn" style={{ marginTop: "1.25rem", width: "100%", justifyContent: "center" }}>
                WhatsApp Us
              </a>
            </div>

            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 className="footer-col-title" style={{ marginBottom: "1rem" }}>Opening Hours</h3>
              {RESTAURANT.hours.map((h) => (
                <div key={h.day} className="footer-hours-row">
                  <span style={{ fontSize: "0.875rem" }}>{h.day}</span>
                  <span className="footer-hours-time">{h.hours}</span>
                </div>
              ))}
            </div>

            <div className="map-embed">
              <iframe
                title={`${RESTAURANT.name} Restaurant Location`}
                src={RESTAURANT.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function FormField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.375rem" }}>
        {label}
        {error && <span style={{ color: "#C1121F", fontWeight: 400, marginLeft: "0.5rem" }}>{error}</span>}
      </label>
      {children}
    </div>
  );
}
