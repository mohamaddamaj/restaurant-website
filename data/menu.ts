// ─── Menu Data ────────────────────────────────────────────────
export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
  tags?: string[];
  popular?: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  icon: string;
  description: string;
  items: MenuItem[];
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "pizza",
    label: "Artisan Pizza",
    icon: "🍕",
    description: "Wood-fired in our 450°C stone oven — every pizza takes 90 seconds of perfection.",
    items: [
      {
        id: "pizza-margherita",
        name: "Margherita Classica",
        description: "San Marzano tomatoes, buffalo mozzarella, fresh basil, extra virgin olive oil",
        price: 22,
        badge: "Classic",
        popular: true,
        tags: ["Vegetarian"],
      },
      {
        id: "pizza-tartufo",
        name: "Tartufo Nero",
        description: "Black truffle cream, fior di latte, wild mushrooms, aged parmesan, truffle oil",
        price: 38,
        badge: "Chef's Pick",
        popular: true,
        tags: ["Vegetarian", "Premium"],
      },
      {
        id: "pizza-diavola",
        name: "Diavola Piccante",
        description: "San Marzano tomatoes, spicy Calabrian salami, mozzarella, chilli flakes, fresh basil",
        price: 26,
        tags: ["Spicy"],
      },
      {
        id: "pizza-prosciutto",
        name: "Prosciutto e Rucola",
        description: "Prosciutto di Parma, rocket, cherry tomatoes, parmesan shavings, mozzarella",
        price: 29,
        badge: "Fan Favourite",
        popular: true,
      },
      {
        id: "pizza-quattro",
        name: "Quattro Stagioni",
        description: "Artichokes, olives, mushrooms, ham, mozzarella, tomato — four seasons in every slice",
        price: 28,
      },
      {
        id: "pizza-burrata",
        name: "Burrata & Nduja",
        description: "Fresh burrata, spicy nduja sausage, roasted red peppers, honey drizzle, basil",
        price: 32,
        badge: "New",
        tags: ["Spicy", "Premium"],
      },
    ],
  },
  {
    id: "pasta",
    label: "Handmade Pasta",
    icon: "🍝",
    description: "Every strand made fresh each morning by our pasta artisans using heritage-grain flour.",
    items: [
      {
        id: "pasta-carbonara",
        name: "Spaghetti alla Carbonara",
        description: "Guanciale, egg yolk, Pecorino Romano, black pepper — the authentic Roman way",
        price: 26,
        badge: "Classic",
        popular: true,
      },
      {
        id: "pasta-tartufo",
        name: "Tagliatelle al Tartufo",
        description: "Hand-rolled egg tagliatelle, black truffle butter, parmesan, chive",
        price: 42,
        badge: "Signature",
        popular: true,
        tags: ["Vegetarian", "Premium"],
      },
      {
        id: "pasta-bolognese",
        name: "Rigatoni alla Bolognese",
        description: "Slow-cooked beef and pork ragù, 6-hour simmer, San Marzano tomatoes, basil",
        price: 28,
        badge: "Fan Favourite",
        popular: true,
      },
      {
        id: "pasta-cacio",
        name: "Tonnarelli Cacio e Pepe",
        description: "Thick spaghetti, aged Pecorino, Grana Padano, cracked black pepper",
        price: 24,
        tags: ["Vegetarian"],
      },
      {
        id: "pasta-amatriciana",
        name: "Bucatini all'Amatriciana",
        description: "Guanciale, San Marzano tomatoes, Pecorino Romano, fresh chilli",
        price: 25,
        tags: ["Spicy"],
      },
      {
        id: "pasta-seafood",
        name: "Linguine ai Frutti di Mare",
        description: "Clams, mussels, prawns, squid, cherry tomatoes, garlic, white wine, parsley",
        price: 36,
        tags: ["Seafood", "Premium"],
      },
    ],
  },
  {
    id: "burgers",
    label: "Gourmet Burgers",
    icon: "🍔",
    description: "Premium beef patties, brioche buns, and house-made sauces — grilled to perfection.",
    items: [
      {
        id: "burger-classic",
        name: "Bella Vista Classic",
        description: "Dry-aged beef patty, aged cheddar, caramelised onions, house sauce, brioche bun",
        price: 24,
        badge: "Classic",
        popular: true,
      },
      {
        id: "burger-truffle",
        name: "Truffle & Gruyère",
        description: "Beef patty, truffle aioli, melted Gruyère, rocket, parmesan crisp",
        price: 32,
        badge: "Chef's Pick",
        popular: true,
        tags: ["Premium"],
      },
      {
        id: "burger-nduja",
        name: "Nduja Smash",
        description: "Double smash patty, spicy nduja, smoked mozzarella, pickled jalapeños",
        price: 28,
        tags: ["Spicy"],
      },
      {
        id: "burger-mediterranean",
        name: "Mediterranean Veggie",
        description: "Grilled portobello, roasted peppers, feta, hummus, herb oil, gluten-free bun",
        price: 22,
        tags: ["Vegetarian", "Gluten Free"],
      },
      {
        id: "burger-lobster",
        name: "Surf & Turf",
        description: "Beef patty, butter-poached lobster tail, lemon butter, micro herbs",
        price: 42,
        badge: "Premium",
        tags: ["Seafood", "Premium"],
      },
      {
        id: "burger-bacon",
        name: "Pancetta & Balsamic",
        description: "Crispy pancetta, balsamic glaze, fontina, arugula, garlic mayo",
        price: 26,
        popular: true,
      },
    ],
  },
  {
    id: "desserts",
    label: "Fine Desserts",
    icon: "🍮",
    description: "Sweet endings crafted in-house by our pastry chef — best paired with dessert wine.",
    items: [
      {
        id: "dessert-tiramisu",
        name: "Tiramisù della Casa",
        description: "Mascarpone, espresso-soaked ladyfingers, dark cocoa, Marsala wine",
        price: 14,
        badge: "Signature",
        popular: true,
      },
      {
        id: "dessert-panna",
        name: "Panna Cotta al Mango",
        description: "Vanilla panna cotta, fresh Alphonso mango coulis, pistachio crumble",
        price: 12,
        popular: true,
        tags: ["Gluten Free"],
      },
      {
        id: "dessert-cannoli",
        name: "Cannoli Siciliani",
        description: "Crisp pastry shells, sweet ricotta, candied peel, dark chocolate, pistachios",
        price: 13,
        badge: "Fan Favourite",
      },
      {
        id: "dessert-gelato",
        name: "Gelato Artigianale",
        description: "Three scoops: pistachio, stracciatella, limone. Served with almond biscotti",
        price: 11,
        tags: ["Gluten Free"],
      },
      {
        id: "dessert-fondant",
        name: "Fondente al Cioccolato",
        description: "Warm dark chocolate fondant, salted caramel core, vanilla bean gelato",
        price: 16,
        popular: true,
      },
      {
        id: "dessert-zeppole",
        name: "Zeppole al Limone",
        description: "Light doughnuts, lemon pastry cream, powdered sugar, candied lemon zest",
        price: 12,
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks & Wine",
    icon: "🍷",
    description: "A curated cellar of 180 labels and handcrafted cocktails by our expert mixologists.",
    items: [
      {
        id: "drink-negroni",
        name: "Negroni Sbagliato",
        description: "Campari, sweet vermouth, Prosecco, blood orange twist — a lighter Italian classic",
        price: 16,
        badge: "Signature",
        popular: true,
      },
      {
        id: "drink-spritz",
        name: "Bella Vista Spritz",
        description: "Aperol, Prosecco DOC, blood orange, rosemary, sparkling water",
        price: 14,
        popular: true,
        tags: ["House Special"],
      },
      {
        id: "drink-barolo",
        name: "Barolo DOCG 2019",
        description: "Glass of premium Barolo from Piedmont — bold, complex, aged 36 months",
        price: 24,
        tags: ["Wine", "Premium"],
      },
      {
        id: "drink-prosecco",
        name: "Prosecco DOC",
        description: "Valdobbiadene extra dry — crisp, floral, perfect as an aperitivo",
        price: 12,
        tags: ["Wine"],
      },
      {
        id: "drink-mocktail",
        name: "Limonata di Sorrento",
        description: "Fresh Sorrento lemon juice, ginger beer, mint, basil, sparkling water",
        price: 10,
        tags: ["Non-Alcoholic"],
      },
      {
        id: "drink-espresso",
        name: "Espresso Martini",
        description: "Vodka, fresh Sicilian espresso, Kahlúa, vanilla — shaken, not stirred",
        price: 18,
        popular: true,
      },
    ],
  },
];
