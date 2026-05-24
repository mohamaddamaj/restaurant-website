import { MENU_CATEGORIES } from "@/data/menu";

export function resolveMenuCategory(cat: string | null) {
  if (cat && MENU_CATEGORIES.some((c) => c.id === cat)) return cat;
  return "pizza";
}

export type ReservationFormSeed = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  notes: string;
};

export function reservationFormFromParams(params: URLSearchParams): ReservationFormSeed {
  return {
    name: params.get("name") ?? "",
    phone: params.get("phone") ?? "",
    email: params.get("email") ?? "",
    date: params.get("date") ?? "",
    time: params.get("time") ?? "",
    guests: params.get("guests") ?? "2",
    occasion: "Just Dining",
    notes: "",
  };
}
