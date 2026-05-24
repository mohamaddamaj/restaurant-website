export type GalleryItem = {
  id: string;
  title: string;
  category: "food" | "interior" | "experience" | "team";
  gradient: string;
  icon: string;
};

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "g1", title: "Truffle Tagliatelle", category: "food", gradient: "linear-gradient(135deg,#2C1810 0%,#8B4513 100%)", icon: "🍝" },
  { id: "g2", title: "Wood-Fire Kitchen", category: "food", gradient: "linear-gradient(135deg,#1A0A00 0%,#D2691E 100%)", icon: "🔥" },
  { id: "g3", title: "Main Dining Room", category: "interior", gradient: "linear-gradient(135deg,#1C1C1E 0%,#4A3728 100%)", icon: "🍽️" },
  { id: "g4", title: "Wine Cellar", category: "interior", gradient: "linear-gradient(135deg,#4A0404 0%,#8B0000 100%)", icon: "🍷" },
  { id: "g5", title: "Anniversary Celebration", category: "experience", gradient: "linear-gradient(135deg,#1A1020 0%,#483060 100%)", icon: "🥂" },
  { id: "g6", title: "Terrace Seating", category: "interior", gradient: "linear-gradient(135deg,#0A1A10 0%,#2D5016 100%)", icon: "🌿" },
  { id: "g7", title: "Artisan Burger", category: "food", gradient: "linear-gradient(135deg,#3D1A00 0%,#C45A00 100%)", icon: "🍔" },
  { id: "g8", title: "Chef Marco Romani", category: "team", gradient: "linear-gradient(135deg,#1C1C0A 0%,#6B6B2A 100%)", icon: "👨‍🍳" },
  { id: "g9", title: "Private Dining", category: "experience", gradient: "linear-gradient(135deg,#0D0D20 0%,#2A2A60 100%)", icon: "🕯️" },
  { id: "g10", title: "Pastry Station", category: "food", gradient: "linear-gradient(135deg,#2A1020 0%,#8B4060 100%)", icon: "🍮" },
  { id: "g11", title: "Sous Chef Team", category: "team", gradient: "linear-gradient(135deg,#102020 0%,#306060 100%)", icon: "👥" },
  { id: "g12", title: "Bar & Cocktails", category: "experience", gradient: "linear-gradient(135deg,#1A0A20 0%,#5A2080 100%)", icon: "🍸" },
];

export const GALLERY_FILTERS = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "interior", label: "Interior" },
  { id: "experience", label: "Experience" },
  { id: "team", label: "Team" },
] as const;
