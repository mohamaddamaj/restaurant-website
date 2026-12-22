export const RESTAURANT = {
  name: "Bella Vista",
  tagline: "Fine Dining",
  phone: "+1 (555) 019-9000",
  phoneRaw: "15550199000",
  email: "hello@bellavista.com",
  address: {
    street: "128 Harbour Street",
    city: "New York, NY 10013",
    full: "128 Harbour Street, New York, NY 10013",
  },
  whatsappMessage: "Hello Bella Vista! I'd like to get in touch.",
  // Fictional address, so the map shows the matching ZIP code area.
  mapEmbed: "https://www.google.com/maps?q=New%20York%2C%20NY%2010013&z=14&output=embed",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=New%20York%2C%20NY%2010013",
  hours: [
    { day: "Monday – Thursday", hours: "12:00 PM – 10:00 PM" },
    { day: "Friday – Saturday", hours: "12:00 PM – 11:30 PM" },
    { day: "Sunday", hours: "11:00 AM – 9:00 PM" },
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
  },
  rating: { value: 4.9, count: 382 },
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${RESTAURANT.phoneRaw}?text=${encodeURIComponent(message)}`;
}
