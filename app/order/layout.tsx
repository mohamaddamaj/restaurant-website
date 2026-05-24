import type { Metadata } from "next";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Order Online",
  description: `Order takeaway or delivery from ${RESTAURANT.name}. Browse the menu and checkout via WhatsApp.`,
};

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
