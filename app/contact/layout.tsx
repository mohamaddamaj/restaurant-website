import type { Metadata } from "next";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${RESTAURANT.name} — address, phone, hours, map, and inquiry form.`,
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
