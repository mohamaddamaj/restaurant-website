import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${RESTAURANT.name} restaurant website.`,
};

export default function TermsPage() {
  return (
    <>
      <PageHero label="Legal" title="Terms of Service" description="Terms for using our website and online services." />
      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container legal-content">
          <p>Last updated: May 2026</p>
          <p>
            By using the {RESTAURANT.name} website, you agree to these terms. Menu items, prices, and availability may
            change without notice. Online reservations are subject to confirmation by our team.
          </p>
          <p>For support, call {RESTAURANT.phone} or email {RESTAURANT.email}.</p>
        </div>
      </section>
    </>
  );
}
