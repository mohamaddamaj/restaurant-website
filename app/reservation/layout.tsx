import type { Metadata } from "next";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Reserve a Table",
  description: `Book your table at ${RESTAURANT.name} online. Choose date, time, and party size in minutes.`,
};

export default function ReservationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
