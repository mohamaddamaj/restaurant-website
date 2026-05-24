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
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a23e28c1191%3A0x49f75d3281df052a!2s150%20Park%20Row%2C%20New%20York%2C%20NY%2010007!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus",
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
