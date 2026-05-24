import { GALLERY_ITEMS } from "./gallery";

export const FEATURED_CATEGORIES = [
  {
    id: "pizza",
    title: "Artisan Pizza",
    description: "Wood-fired perfection with premium Italian ingredients",
    href: "/menu?cat=pizza",
    badge: "Chef's Pick",
  },
  {
    id: "burgers",
    title: "Gourmet Burgers",
    description: "Premium beef patties with house-made sauces and brioche buns",
    href: "/menu?cat=burgers",
    badge: "Popular",
  },
  {
    id: "pasta",
    title: "Handmade Pasta",
    description: "Freshly crafted daily with authentic recipes",
    href: "/menu?cat=pasta",
    badge: "Signature",
  },
  {
    id: "desserts",
    title: "Fine Desserts",
    description: "Elegant sweet endings to your perfect evening",
    href: "/menu?cat=desserts",
    badge: "Fan Favourite",
  },
] as const;

export const REVIEWS = [
  {
    name: "Sophia M.",
    avatar: "SM",
    rating: 5,
    text: "An absolutely magical evening. The truffle pasta was divine — I've never tasted anything so perfectly balanced. The service was warm and attentive without being intrusive.",
    date: "March 2026",
    tag: "Anniversary Dinner",
  },
  {
    name: "James & Aisha K.",
    avatar: "JK",
    rating: 5,
    text: "We celebrated our 10th anniversary here and it couldn't have been more perfect. The ambiance, the food, the staff — everything exceeded our expectations.",
    date: "February 2026",
    tag: "Special Occasion",
  },
  {
    name: "Lorenzo R.",
    avatar: "LR",
    rating: 5,
    text: "As an Italian myself, I was skeptical — but this is the real deal. The wood-fired pizza brought back memories of Naples. Bella Vista is aptly named.",
    date: "January 2026",
    tag: "Regular Guest",
  },
  {
    name: "Charlotte B.",
    avatar: "CB",
    rating: 5,
    text: "The wine pairing experience was extraordinary. Our sommelier was knowledgeable and passionate. The food was stunning — we'll be back very soon.",
    date: "April 2026",
    tag: "Business Dinner",
  },
] as const;

/** First 6 gallery items for homepage preview */
export const GALLERY_PREVIEW = GALLERY_ITEMS.slice(0, 6).map((item) => ({
  id: item.id,
  label: item.title,
  color: item.gradient,
  icon: item.icon,
}));

export const HOME_STATS = [
  { value: "15+", label: "Years of Excellence" },
  { value: "48", label: "Signature Dishes" },
  { value: "4.9★", label: "Average Rating" },
  { value: "12K+", label: "Happy Guests" },
] as const;
