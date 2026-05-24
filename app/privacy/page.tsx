import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${RESTAURANT.name} restaurant website.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero label="Legal" title="Privacy Policy" description="How we collect, use, and protect your information." />
      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container legal-content">
          <p>Last updated: May 2026</p>
          <p>
            {RESTAURANT.name} (&quot;we&quot;) respects your privacy. Information submitted through our reservation,
            contact, and order forms is used only to respond to your request and improve our service.
          </p>
          <p>We do not sell personal data. For questions, contact us at {RESTAURANT.email}.</p>
        </div>
      </section>
    </>
  );
}
