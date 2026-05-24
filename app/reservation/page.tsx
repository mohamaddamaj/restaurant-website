"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { RESTAURANT, whatsappUrl } from "@/data/restaurant";
import { reservationFormFromParams, type ReservationFormSeed } from "@/lib/url-params";

type FormData = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const TIME_SLOTS = [
  "12:00 PM","12:30 PM","1:00 PM","1:30 PM","2:00 PM","2:30 PM",
  "3:00 PM","3:30 PM","6:00 PM","6:30 PM","7:00 PM","7:30 PM",
  "8:00 PM","8:30 PM","9:00 PM","9:30 PM","10:00 PM",
];

const OCCASIONS = [
  "Just Dining","Birthday","Anniversary","Business Dinner",
  "Date Night","Family Gathering","Engagement","Other",
];

function ReservationPageContent({ initialForm }: { initialForm: ReservationFormSeed }) {
  const [form, setForm]         = useState<FormData>(initialForm);
  const [errors, setErrors]     = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [refCode, setRefCode]   = useState("");

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim())                      e.name    = "Full name is required";
    if (!form.phone.trim())                     e.phone   = "Phone number is required";
    if (!/^[\d\s\-+()]{7,}$/.test(form.phone)) e.phone   = "Enter a valid phone number";
    if (!form.email.trim())                     e.email   = "Email address is required";
    if (!/\S+@\S+\.\S+/.test(form.email))       e.email   = "Enter a valid email address";
    if (!form.date)                             e.date    = "Please select a date";
    else {
      const d = new Date(form.date);
      d.setHours(0,0,0,0);
      const t = new Date(); t.setHours(0,0,0,0);
      if (d < t)                                e.date    = "Date must be today or in the future";
    }
    if (!form.time)                             e.time    = "Please select a time slot";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Submission failed");
      setRefCode(data.refCode ?? "BV" + Math.random().toString(36).substring(2, 8).toUpperCase());
      setSubmitted(true);
    } catch {
      setErrors({ name: "Could not submit. Please try again or contact us by phone." });
    } finally {
      setLoading(false);
    }
  };

  const set = (key: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm(p => ({ ...p, [key]: e.target.value }));
    if (errors[key]) setErrors(p => ({ ...p, [key]: undefined }));
  };

  const whatsappLink = whatsappUrl(
    `Hello ${RESTAURANT.name}! I'd like to confirm my reservation:\n\n` +
    `Name: ${form.name}\nDate: ${form.date}\nTime: ${form.time}\n` +
    `Guests: ${form.guests}\nOccasion: ${form.occasion}\nRef: ${refCode}`
  );

  return (
    <>
      {/* ── Page Hero ── */}
      <section style={{
        background:"linear-gradient(135deg, var(--color-charcoal) 0%, #2C1810 60%, #1C1C1E 100%)",
        paddingTop:"calc(var(--nav-height) + 4rem)",
        paddingBottom:"4rem",
        position:"relative", overflow:"hidden",
      }}>
        <div style={{ position:"absolute", top:"-80px", right:"-80px", width:350, height:350, borderRadius:"50%", border:"1px solid rgba(212,175,55,0.08)", pointerEvents:"none" }}/>
        <div className="container" style={{ position:"relative", zIndex:1, textAlign:"center" }}>
          <div className="section-label" style={{ justifyContent:"center", marginBottom:"1.25rem" }}>Book a Table</div>
          <h1 className="heading-section" style={{ color:"white", marginBottom:"1rem" }}>Reserve Your Evening</h1>
          <p style={{ color:"rgba(255,255,255,0.65)", fontSize:"1.05rem", maxWidth:500, margin:"0 auto" }}>
            Secure your table in minutes. We look forward to welcoming you.
          </p>
        </div>
      </section>

      <section className="section" style={{ background:"var(--color-cream)" }}>
        <div className="container" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(320px,1fr))", gap:"3rem", alignItems:"start" }}>

          {/* ── Form / Confirmation ── */}
          <div>
            {submitted ? (
              <SuccessState form={form} refCode={refCode} whatsappLink={whatsappLink} onReset={() => { setSubmitted(false); setForm({ name:"", phone:"", email:"", date:"", time:"", guests:"2", occasion:"Just Dining", notes:"" }); }} />
            ) : (
              <div style={{ background:"var(--color-white)", borderRadius:"var(--radius-xl)", boxShadow:"var(--shadow-lg)", padding:"clamp(1.5rem,4vw,2.5rem)" }}>
                <h2 style={{ fontFamily:"var(--font-display)", fontSize:"1.75rem", fontWeight:700, marginBottom:"0.5rem" }}>
                  Booking Details
                </h2>
                <p style={{ color:"var(--color-text-secondary)", fontSize:"0.9rem", marginBottom:"2rem" }}>
                  All fields marked <span style={{ color:"var(--color-brand-orange)" }}>*</span> are required.
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", marginBottom:"1rem" }}>
                    <Field id="res-name" label="Full Name" required error={errors.name}>
                      <input id="res-name" type="text" placeholder="Your full name" value={form.name} onChange={set("name")}
                        style={inputStyle(!!errors.name)} />
                    </Field>
                    <Field id="res-phone" label="Phone Number" required error={errors.phone}>
                      <input id="res-phone" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={set("phone")}
                        style={inputStyle(!!errors.phone)} />
                    </Field>
                  </div>

                  <div style={{ marginBottom:"1rem" }}>
                    <Field id="res-email" label="Email Address" required error={errors.email}>
                      <input id="res-email" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")}
                        style={inputStyle(!!errors.email)} />
                    </Field>
                  </div>

                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", marginBottom:"1rem" }}>
                    <Field id="res-date" label="Reservation Date" required error={errors.date}>
                      <input id="res-date" type="date" value={form.date} onChange={set("date")}
                        min={new Date().toISOString().split("T")[0]}
                        style={inputStyle(!!errors.date)} />
                    </Field>
                    <Field id="res-guests" label="Number of Guests" required>
                      <select id="res-guests" value={form.guests} onChange={set("guests")} style={inputStyle(false)}>
                        {Array.from({length:20},(_,i)=>i+1).map(n=>(
                          <option key={n} value={n}>{n} {n===1?"Guest":"Guests"}</option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  {/* Time slots */}
                  <div style={{ marginBottom:"1rem" }}>
                    <label style={labelStyle}>Preferred Time <span style={{ color:"var(--color-brand-orange)" }}>*</span></label>
                    {errors.time && <span style={{ color:"#C1121F", fontSize:"0.78rem", marginLeft:"0.5rem" }}>{errors.time}</span>}
                    <div style={{ display:"flex", flexWrap:"wrap", gap:"0.5rem", marginTop:"0.5rem" }}>
                      {TIME_SLOTS.map(slot => (
                        <button
                          key={slot}
                          type="button"
                          id={`time-${slot.replace(/\s|:/g,"-")}`}
                          onClick={() => { setForm(p=>({...p,time:slot})); setErrors(p=>({...p,time:undefined})); }}
                          style={{
                            padding:"0.4rem 0.875rem",
                            background: form.time===slot ? "var(--color-brand-orange)" : "var(--color-cream)",
                            color: form.time===slot ? "white" : "var(--color-text-secondary)",
                            border: form.time===slot ? "none" : `1px solid ${errors.time ? "#C1121F" : "var(--color-divider)"}`,
                            borderRadius:"var(--radius-sm)",
                            fontFamily:"var(--font-body)", fontSize:"0.8rem", fontWeight:500,
                            cursor:"pointer", transition:"all var(--transition)",
                          }}
                        >{slot}</button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1rem", marginBottom:"1rem" }}>
                    <Field id="res-occasion" label="Occasion">
                      <select id="res-occasion" value={form.occasion} onChange={set("occasion")} style={inputStyle(false)}>
                        {OCCASIONS.map(o=><option key={o} value={o}>{o}</option>)}
                      </select>
                    </Field>
                  </div>

                  <div style={{ marginBottom:"1.75rem" }}>
                    <label htmlFor="res-notes" style={labelStyle}>Special Requests</label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      placeholder="Dietary requirements, seating preferences, celebratory details..."
                      value={form.notes}
                      onChange={set("notes")}
                      style={{ ...inputStyle(false), resize:"vertical", minHeight:90 }}
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-reservation"
                    disabled={loading}
                    className="btn btn-primary btn-lg"
                    style={{ width:"100%", justifyContent:"center", opacity:loading?0.8:1 }}
                  >
                    {loading ? (
                      <>
                        <svg style={{ animation:"spin 1s linear infinite" }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                        </svg>
                        Confirming...
                      </>
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="18" rx="2"/>
                          <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                          <line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>
                        Confirm Reservation
                      </>
                    )}
                  </button>
                </form>

                <style>{`@keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }`}</style>
              </div>
            )}
          </div>

          {/* ── Sidebar info ── */}
          <div style={{ display:"flex", flexDirection:"column", gap:"1.5rem" }}>
            <InfoBox
              icon="🕐"
              title="Opening Hours"
              items={RESTAURANT.hours.map((h) => ({ label: h.day, value: h.hours }))}
            />
            <InfoBox
              icon="📍"
              title="Location"
              items={[
                { label:"Address", value: RESTAURANT.address.street },
                { label:"City", value: RESTAURANT.address.city },
                { label:"Parking", value:"Valet available Fri–Sun" },
              ]}
            />
            <InfoBox
              icon="📞"
              title="Contact"
              items={[
                { label:"Phone", value: RESTAURANT.phone },
                { label:"Email", value: RESTAURANT.email },
                { label:"WhatsApp", value: RESTAURANT.phone },
              ]}
            />
            {/* Policy */}
            <div style={{
              background:"var(--color-white)", borderRadius:"var(--radius-lg)",
              padding:"1.5rem", boxShadow:"var(--shadow-card)",
              borderLeft:"4px solid var(--color-brand-gold)",
            }}>
              <h3 style={{ fontFamily:"var(--font-display)", fontSize:"1.05rem", fontWeight:600, marginBottom:"0.875rem" }}>
                Reservation Policy
              </h3>
              <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:"0.6rem" }}>
                {[
                  "Reservations held for 15 minutes",
                  "Cancellations accepted up to 4 hours prior",
                  "Groups of 8+ please call directly",
                  "Special arrangements available on request",
                ].map(p => (
                  <li key={p} style={{ display:"flex", gap:"0.625rem", alignItems:"flex-start", fontSize:"0.875rem", color:"var(--color-text-secondary)" }}>
                    <span style={{ color:"var(--color-brand-orange)", fontWeight:700, flexShrink:0 }}>›</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Success state ── */
function SuccessState({ form, refCode, whatsappLink, onReset }: {
  form: FormData; refCode: string; whatsappLink: string; onReset: () => void;
}) {
  return (
    <div style={{
      background:"var(--color-white)", borderRadius:"var(--radius-xl)",
      boxShadow:"var(--shadow-lg)", padding:"2.5rem", textAlign:"center",
    }}>
      <div style={{
        width:72, height:72, borderRadius:"50%",
        background:"linear-gradient(135deg, var(--color-brand-orange), var(--color-brand-gold))",
        display:"flex", alignItems:"center", justifyContent:"center",
        margin:"0 auto 1.5rem", fontSize:"2rem",
        boxShadow:"var(--shadow-warm)",
      }}>✓</div>
      <h2 style={{ fontFamily:"var(--font-display)", fontSize:"1.75rem", fontWeight:700, marginBottom:"0.75rem", color:"var(--color-text-primary)" }}>
        Reservation Confirmed!
      </h2>
      <p style={{ color:"var(--color-text-secondary)", marginBottom:"2rem", lineHeight:1.7 }}>
        Thank you, <strong>{form.name}</strong>. Your table for{" "}
        <strong>{form.guests} guest{parseInt(form.guests)>1?"s":""}</strong> is reserved for{" "}
        <strong>{form.date}</strong> at <strong>{form.time}</strong>.
      </p>
      <div style={{
        background:"var(--color-cream)", borderRadius:"var(--radius-lg)",
        padding:"1.25rem", marginBottom:"2rem",
        display:"inline-block",
      }}>
        <div style={{ fontSize:"0.75rem", color:"var(--color-text-light)", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"0.25rem" }}>
          Reference Code
        </div>
        <div style={{ fontFamily:"var(--font-display)", fontSize:"2rem", fontWeight:800, color:"var(--color-brand-orange)", letterSpacing:"0.05em" }}>
          {refCode}
        </div>
      </div>
      <p style={{ color:"var(--color-text-secondary)", fontSize:"0.875rem", marginBottom:"2rem" }}>
        A confirmation will be sent to <strong>{form.email}</strong>.
        Please present your reference code on arrival.
      </p>
      <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", justifyContent:"center" }}>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" id="confirm-whatsapp-btn"
          className="btn btn-primary" style={{ background:"#25D366" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Confirm via WhatsApp
        </a>
        <button onClick={onReset} className="btn btn-outline-dark" id="new-reservation-btn">
          Make Another Reservation
        </button>
      </div>
    </div>
  );
}

function InfoBox({ icon, title, items }: { icon:string; title:string; items:{label:string;value:string}[] }) {
  return (
    <div style={{ background:"var(--color-white)", borderRadius:"var(--radius-lg)", padding:"1.5rem", boxShadow:"var(--shadow-card)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"1.25rem" }}>
        <span style={{ fontSize:"1.5rem" }}>{icon}</span>
        <h3 style={{ fontFamily:"var(--font-display)", fontSize:"1.1rem", fontWeight:600 }}>{title}</h3>
      </div>
      {items.map(i => (
        <div key={i.label} style={{ display:"flex", justifyContent:"space-between", paddingBottom:"0.625rem", marginBottom:"0.625rem", borderBottom:"1px solid var(--color-divider)" }}>
          <span style={{ fontSize:"0.875rem", color:"var(--color-text-secondary)" }}>{i.label}</span>
          <span style={{ fontSize:"0.875rem", fontWeight:600, color:"var(--color-text-primary)", textAlign:"right" }}>{i.value}</span>
        </div>
      ))}
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display:"block", fontFamily:"var(--font-body)",
  fontSize:"0.8rem", fontWeight:600,
  color:"var(--color-text-primary)", marginBottom:"0.375rem",
};

function inputStyle(hasError: boolean): React.CSSProperties {
  return {
    width:"100%", padding:"0.75rem 1rem",
    border:`1.5px solid ${hasError ? "#C1121F" : "var(--color-divider)"}`,
    borderRadius:"var(--radius-md)",
    fontFamily:"var(--font-body)", fontSize:"0.9rem",
    color:"var(--color-text-primary)",
    background:"var(--color-white)",
    outline:"none", transition:"border-color var(--transition)",
  };
}

function Field({ id, label, required, error, children }: {
  id: string; label: string; required?: boolean; error?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        {label}{required && <span style={{ color:"var(--color-brand-orange)" }}> *</span>}
        {error && <span style={{ color:"#C1121F", fontSize:"0.75rem", fontWeight:400, marginLeft:"0.5rem" }}>{error}</span>}
      </label>
      {children}
    </div>
  );
}

function ReservationPageGate() {
  const searchParams = useSearchParams();
  const initialForm = reservationFormFromParams(searchParams);
  return <ReservationPageContent key={searchParams.toString()} initialForm={initialForm} />;
}

export default function ReservationPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "60vh", background: "var(--color-cream)" }} />}>
      <ReservationPageGate />
    </Suspense>
  );
}
