"use client";

import { useState, useMemo, useLayoutEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { MENU_CATEGORIES } from "@/data/menu";
import { getMenuItemById } from "@/data/menu-utils";
import { RESTAURANT, whatsappUrl } from "@/data/restaurant";
import { clearCart, type CartLine } from "@/lib/cart";
import { usePersistedCart } from "@/lib/use-persisted-cart";
import { resolveMenuCategory } from "@/lib/url-params";

function mergeAddItem(cart: CartLine[], item: { id: string; name: string; price: number }) {
  const existing = cart.find((l) => l.id === item.id);
  if (existing) {
    return cart.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l));
  }
  return [...cart, { id: item.id, name: item.name, price: item.price, qty: 1 }];
}

function OrderPageContent({
  initialAddId,
  initialCategory,
}: {
  initialAddId: string | null;
  initialCategory: string;
}) {
  const [cart, setCart] = usePersistedCart();
  const [activeCat, setActiveCat] = useState(initialCategory);
  const [checkout, setCheckout] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [orderRef, setOrderRef] = useState("");
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", notes: "" });

  useLayoutEffect(() => {
    if (!initialAddId) return;
    const item = getMenuItemById(initialAddId);
    if (!item) return;
    setCart((prev) => mergeAddItem(prev, item));
    setActiveCat(item.categoryId);
  }, [initialAddId, setCart]);

  const category = MENU_CATEGORIES.find((c) => c.id === activeCat)!;

  const cartTotal = useMemo(() => cart.reduce((sum, line) => sum + line.price * line.qty, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((sum, line) => sum + line.qty, 0), [cart]);

  const addToCart = (id: string, name: string, price: number) => {
    setCart((prev) => mergeAddItem(prev, { id, name, price }));
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((l) => (l.id === id ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0)
    );
  };

  const whatsappOrderLink = whatsappUrl(
    `Hello ${RESTAURANT.name}! I'd like to place an order:\n\n` +
      cart.map((l) => `• ${l.name} x${l.qty} — $${(l.price * l.qty).toFixed(2)}`).join("\n") +
      `\n\nTotal: $${cartTotal.toFixed(2)}\n` +
      `Name: ${customer.name}\nPhone: ${customer.phone}\n` +
      (customer.address ? `Address: ${customer.address}\n` : "") +
      (customer.notes ? `Notes: ${customer.notes}\n` : "") +
      `Ref: ${orderRef}`
  );

  const handleConfirm = () => {
    if (!customer.name.trim() || !customer.phone.trim() || cart.length === 0) return;
    setOrderRef("ORD" + Math.random().toString(36).substring(2, 8).toUpperCase());
    setConfirmed(true);
  };

  const resetOrder = () => {
    setConfirmed(false);
    setCheckout(false);
    clearCart();
    setCustomer({ name: "", phone: "", address: "", notes: "" });
    setOrderRef("");
  };

  if (confirmed) {
    return (
      <>
        <PageHero
          label="Order Confirmed"
          title="Thank You!"
          description="Your order has been received. Complete checkout via WhatsApp for fastest service."
        />
        <section className="section" style={{ background: "var(--color-cream)" }}>
          <div className="container" style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
            <div className="order-success-card">
              <div className="order-success-icon">✓</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.75rem", marginBottom: "0.75rem" }}>
                Order #{orderRef}
              </h2>
              <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem", lineHeight: 1.7 }}>
                Total: <strong>${cartTotal.toFixed(2)}</strong> — {cartCount} item{cartCount !== 1 ? "s" : ""}
              </p>
              <a href={whatsappOrderLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg" style={{ background: "#25D366", justifyContent: "center", width: "100%", marginBottom: "1rem" }}>
                Send Order via WhatsApp
              </a>
              <button type="button" className="btn btn-outline-dark" style={{ width: "100%", justifyContent: "center" }} onClick={resetOrder}>
                Place Another Order
              </button>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        label="Order Online"
        title="Takeaway & Delivery"
        description="Browse our menu, build your order, and checkout in minutes via WhatsApp."
      />

      <div style={{ background: "var(--color-cream)", minHeight: "60vh", paddingBottom: "5rem" }}>
        <div className="container order-layout" style={{ paddingTop: "2.5rem" }}>
          <div className="order-menu-col">
            <div className="menu-tabs">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className={`menu-tab ${activeCat === cat.id ? "menu-tab-active" : ""}`}
                >
                  <span>{cat.icon}</span> {cat.label}
                </button>
              ))}
            </div>

            <div className="order-items-grid">
              {category.items.map((item) => (
                <div key={item.id} className="card order-item-card">
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: "0.5rem" }}>{item.name}</h3>
                  <p style={{ color: "var(--color-text-secondary)", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: "1rem" }}>{item.description}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 700, color: "var(--color-brand-orange)" }}>${item.price}</span>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => addToCart(item.id, item.name, item.price)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="order-cart-panel card">
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", marginBottom: "1.25rem" }}>
              Your Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </h2>

            {cart.length === 0 ? (
              <p style={{ color: "var(--color-text-secondary)", fontSize: "0.9rem" }}>Your cart is empty. Add items from the menu.</p>
            ) : (
              <>
                <ul className="cart-lines">
                  {cart.map((line) => (
                    <li key={line.id} className="cart-line">
                      <div>
                        <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{line.name}</div>
                        <div style={{ color: "var(--color-brand-orange)", fontSize: "0.85rem" }}>${(line.price * line.qty).toFixed(2)}</div>
                      </div>
                      <div className="qty-controls">
                        <button type="button" aria-label="Decrease quantity" onClick={() => updateQty(line.id, -1)}>−</button>
                        <span>{line.qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => updateQty(line.id, 1)}>+</button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="cart-total">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </>
            )}

            {!checkout ? (
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center", marginTop: "1.5rem" }}
                disabled={cart.length === 0}
                onClick={() => setCheckout(true)}
              >
                Proceed to Checkout
              </button>
            ) : (
              <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                <input type="text" placeholder="Full name *" value={customer.name} onChange={(e) => setCustomer((p) => ({ ...p, name: e.target.value }))} className="form-input" />
                <input type="tel" placeholder="Phone number *" value={customer.phone} onChange={(e) => setCustomer((p) => ({ ...p, phone: e.target.value }))} className="form-input" />
                <input type="text" placeholder="Delivery address (optional)" value={customer.address} onChange={(e) => setCustomer((p) => ({ ...p, address: e.target.value }))} className="form-input" />
                <textarea placeholder="Order notes (optional)" rows={2} value={customer.notes} onChange={(e) => setCustomer((p) => ({ ...p, notes: e.target.value }))} className="form-input" style={{ resize: "vertical" }} />
                <button type="button" className="btn btn-primary" style={{ justifyContent: "center" }} onClick={handleConfirm}>
                  Confirm Order
                </button>
                <button type="button" className="btn btn-outline-dark btn-sm" style={{ justifyContent: "center" }} onClick={() => setCheckout(false)}>
                  Back to Cart
                </button>
              </div>
            )}

            <p style={{ fontSize: "0.75rem", color: "var(--color-text-light)", marginTop: "1rem", textAlign: "center" }}>
              Or <Link href="/menu" style={{ color: "var(--color-brand-orange)", fontWeight: 600 }}>browse full menu</Link>
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}

function OrderPageGate() {
  const searchParams = useSearchParams();
  const addId = searchParams.get("add");
  const item = addId ? getMenuItemById(addId) : null;
  const initialCategory = item ? item.categoryId : resolveMenuCategory(null);
  const gateKey = `${addId ?? "order"}-${initialCategory}`;

  return <OrderPageContent key={gateKey} initialAddId={addId} initialCategory={initialCategory} />;
}

export default function OrderPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "60vh", background: "var(--color-cream)" }} />}>
      <OrderPageGate />
    </Suspense>
  );
}
