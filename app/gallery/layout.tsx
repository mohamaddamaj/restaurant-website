import type { Metadata } from "next";
import { RESTAURANT } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Food photography, interior design, and atmosphere at ${RESTAURANT.name}.`,
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
