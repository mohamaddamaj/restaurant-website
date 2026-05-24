"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function QuickReservation() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (name.trim()) params.set("name", name.trim());
    if (phone.trim()) params.set("phone", phone.trim());
    if (date) params.set("date", date);
    if (time) params.set("time", time);
    if (guests) params.set("guests", guests);
    const qs = params.toString();
    router.push(`/reservation${qs ? `?${qs}` : ""}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {[
        { id: "res-name", type: "text" as const, label: "Full Name", value: name, onChange: setName, placeholder: "Your name" },
        { id: "res-phone", type: "tel" as const, label: "Phone", value: phone, onChange: setPhone, placeholder: "+1 (555) 000-0000" },
        { id: "res-date", type: "date" as const, label: "Date", value: date, onChange: setDate, placeholder: "" },
        { id: "res-time", type: "time" as const, label: "Time", value: time, onChange: setTime, placeholder: "" },
      ].map((f) => (
        <div key={f.id}>
          <label htmlFor={f.id} style={{ display: "block", color: "rgba(255,255,255,0.65)", fontSize: "0.8rem", fontWeight: 500, marginBottom: "0.375rem" }}>
            {f.label}
          </label>
          <input id={f.id} type={f.type} placeholder={f.placeholder} value={f.value} onChange={(e) => f.onChange(e.target.value)} className="quick-res-input" min={f.type === "date" ? new Date().toISOString().split("T")[0] : undefined} />
        </div>
      ))}
      <div>
        <label htmlFor="res-guests" style={{ display: "block", color: "rgba(255,255,255,0.65)", fontSize: "0.8rem", fontWeight: 500, marginBottom: "0.375rem" }}>
          Guests
        </label>
        <select id="res-guests" className="quick-res-input" value={guests} onChange={(e) => setGuests(e.target.value)}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n} style={{ background: "var(--color-charcoal)" }}>
              {n} {n === 1 ? "Guest" : "Guests"}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn btn-primary" style={{ justifyContent: "center", marginTop: "0.5rem" }} id="quick-reserve-submit">
        Continue to Reservation
      </button>
    </form>
  );
}
