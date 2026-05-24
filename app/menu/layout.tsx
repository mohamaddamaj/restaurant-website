import type { Metadata } from "next";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Menu",
  description: `Explore ${RESTAURANT.name}'s menu — artisan pizza, gourmet burgers, handmade pasta, desserts, and drinks.`,
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
